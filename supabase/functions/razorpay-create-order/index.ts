import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";
const cors={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, apikey, content-type, x-client-info","Access-Control-Allow-Methods":"POST, OPTIONS"};
const json=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers:{...cors,"Content-Type":"application/json"}});
Deno.serve(async(req:Request)=>{
 if(req.method==="OPTIONS")return new Response("ok",{headers:cors});
 if(req.method!=="POST")return json({error:"Method not allowed"},405);
 return json({error:"Masti Masala Pro payments are temporarily disabled while Razorpay reviews and approves this app. No new payment orders can be created."},503);
 try{
  const keyId=Deno.env.get("RAZORPAY_KEY_ID"),keySecret=Deno.env.get("RAZORPAY_KEY_SECRET"),supabaseUrl=Deno.env.get("SUPABASE_URL");
  let keys:Record<string,string>={};try{keys=JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS")||"{}");}catch{}
  const serviceKey=keys.default||Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if(!keyId||!keySecret||!supabaseUrl||!serviceKey)return json({error:"Payment setup incomplete. Configure Razorpay and Supabase server secrets."},503);
  const auth=req.headers.get("Authorization")||"",jwt=auth.replace(/^Bearer\s+/i,"");
  if(!jwt||jwt===auth)return json({error:"Sign in is required."},401);
  const admin=createClient(supabaseUrl,serviceKey,{auth:{persistSession:false}});
  const {data:userData,error:authError}=await admin.auth.getUser(jwt);
  if(authError||!userData.user)return json({error:"Invalid user session."},401);
  let body:any;try{body=await req.json();}catch{return json({error:"Invalid JSON body."},400);}
  const kind=body?.type==="membership"?"membership":"gems";
  let row:any,amount:number,notes:any,gems:number|undefined;
  if(kind==="membership"){
   if(!body.plan_id)return json({error:"Choose a membership plan."},400);
   const {data:plan,error}=await admin.from("membership_plans").select("id,name,price_inr,duration_days,is_active,bonus_gems").eq("id",body.plan_id).eq("is_active",true).single();
   if(error||!plan)return json({error:"Membership plan unavailable."},404);
   const {data:created,error:insertError}=await admin.from("membership_orders").insert({user_id:userData.user.id,plan_id:plan.id,amount_paise:plan.price_inr*100,bonus_gems:plan.bonus_gems,status:"created"}).select("id").single();
   if(insertError||!created)return json({error:"Could not create membership order."},500);
   row=created;amount=plan.price_inr*100;notes={purchase_type:"membership",masti_order_id:row.id,user_id:userData.user.id,plan_id:plan.id};
  }else{
   if(!body.package_id)return json({error:"Choose a Gems package."},400);
   const {data:pack,error}=await admin.from("gem_packages").select("id,price_inr,gems,is_active,available_from_day").eq("id",body.package_id).eq("is_active",true).single();
   if(error||!pack)return json({error:"Package not found or inactive."},404);
   const {data:created,error:insertError}=await admin.from("gem_payment_orders").insert({user_id:userData.user.id,package_id:pack.id,amount_paise:pack.price_inr*100,gems:pack.gems,status:"created"}).select("id").single();
   if(insertError||!created)return json({error:"Could not create internal payment order."},500);
   row=created;amount=pack.price_inr*100;gems=Number(pack.gems);notes={purchase_type:"gems",masti_order_id:row.id,user_id:userData.user.id,package_id:pack.id};
  }
  const rp=await fetch("https://api.razorpay.com/v1/orders",{method:"POST",headers:{"Authorization":"Basic "+btoa(keyId+":"+keySecret),"Content-Type":"application/json"},body:JSON.stringify({amount,currency:"INR",receipt:row.id.replaceAll("-","").slice(0,40),notes})});
  const remote=await rp.json().catch(()=>({}));
  if(!rp.ok||!remote.id){
   const table=kind==="membership"?"membership_orders":"gem_payment_orders";
   await admin.from(table).update({status:"failed"}).eq("id",row.id);
   return json({error:remote?.error?.description||"Razorpay rejected the order. Check payment keys."},502);
  }
  const table=kind==="membership"?"membership_orders":"gem_payment_orders";
  const {error:updateError}=await admin.from(table).update({razorpay_order_id:remote.id}).eq("id",row.id);
  if(updateError)return json({error:"Order created but internal linking failed. Contact support before retrying."},500);
  return json({order_id:remote.id,amount:remote.amount,currency:remote.currency,key_id:keyId,internal_order_id:row.id,purchase_type:kind,...(kind==="gems"?{gems}:{})});
 }catch(e){console.error("razorpay-create-order:",e);return json({error:"Payment order service error."},500);}
});