const d=db.getSiblingDB('fashion_assignment');
for(const n of ['customers','products','orders']) {d[n].deleteMany({});d[n].insertMany(JSON.parse(require('fs').readFileSync(n+'.json','utf8')));}
printjson(d.orders.find({status:'Delivered'},{_id:0,order_id:1,quantity:1}).sort({quantity:-1,order_id:1}).limit(5).toArray());
printjson(d.orders.countDocuments({status:'Cancelled'}));
printjson(d.orders.aggregate([{$match:{status:'Delivered'}},{$lookup:{from:'products',localField:'product_id',foreignField:'product_id',as:'product'}},{$unwind:'$product'},{$group:{_id:'$product.category',revenue:{$sum:{$multiply:['$quantity','$product.price']}}}},{$sort:{_id:1}}]).toArray());