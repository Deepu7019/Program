sudo docker pull mongo:8
sudo docker run -d --name mongodb -p 27017:27017 mongo:8
sudo docker exec -it mongodb mongosh
use catalogDB
db.catalog.insertMany([
{
 item_id:"A001",
 name:"Classic Leather Backpack",
 description:"Durable leather backpack with multiple compartments",
 tags:["leather","backpack","travel"],
 price:120, in_stock:true
},
{
 item_id:"A002",
 name:"Ergonomic Office Chair",
 description:"Adjustable office chair with lumbar support",
 tags:["office","chair","comfort"],
 price:280, in_stock:false
},
{
 item_id:"A003",
 name:"Durable Cotton T-Shirt",
 description:"Soft and durable eco-friendly cotton t-shirt",
 tags:["cotton","tshirt","organic"],
 price:25, in_stock:true
}
]);

db.catalog.createIndex({
 name:"text",
 description:"text",
 tags:"text"
});

db.catalog.aggregate([
 {
  $match: {
   $text: { $search: "durable backpack" }
  }
 },
 {
  $project: {
   _id:0,
   name:1,
   price:1,
   score: { $meta:"textScore" }
  }
 }
]); 

db.catalog.find().pretty()
