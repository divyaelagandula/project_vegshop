window.addEventListener("DOMContentLoaded", function() {
    axios.get("https://crudcrud.com/api/cd509706603341b6bd9853f0c9d95b27/data")
    .then((res)=>{
        for(let i=0;i<res.data.length;i++){
            display(res.data[i])
        }
    })
    .catch((err)=>{
        console.log(err)
    })
})



const form=document.getElementById("form")
form.addEventListener("submit",function(event){
    event.preventDefault()
    const name=document.getElementById("name").value
    const price=document.getElementById("price").value
    const quantity=document.getElementById("quantity").value
    let obj={
        name,price,quantity
    }
    axios.post("https://crudcrud.com/api/cd509706603341b6bd9853f0c9d95b27/data",obj)
.then((res)=>{
    console.log(res.data)
    display(res.data)
    document.getElementById("name").value=""
    document.getElementById("price").value=""   
    document.getElementById("quantity").value=""
})
.catch((err)=>{
    console.log(err)
})

})
function display(data){
    const div=document.getElementById("items")
    const i_div=document.createElement("div")
    i_div.style.display="flex"
    i_div.style.gap="10px"
    i_div.id=data._id
    const span=document.createElement("span")
    span.id="my_data"
    span.textContent=`${data.name}  RS:${data.price} ${data.quantity}KG`
    const input=document.createElement("input")
    input.type="number"
    input.id="input"
    input.name="kgs_tobuy"
    const buy_btn=document.createElement("button")
    buy_btn.textContent="buy"
    const delete_btn=document.createElement("button")
    delete_btn.textContent="delete"
    i_div.appendChild(span)
    i_div.appendChild(input)
    i_div.appendChild(buy_btn)
    i_div.appendChild(delete_btn)
    div.appendChild(i_div)
    updateCount()
    buy_btn.addEventListener("click",()=>{
        buyitem(data, input.value)
    })
    delete_btn.addEventListener("click",()=>{
        deletedata(data._id )
})
}

function buyitem(data, buyquantity) {
    if (buyquantity > data.quantity) {
        alert("You cannot buy more than available quantity");
        return;
    }
    const newQuantity = data.quantity - buyquantity;
    let obj = {
        name: data.name,    
        price: data.price,
        quantity: newQuantity
    }
    axios.put(`https://crudcrud.com/api/cd509706603341b6bd9853f0c9d95b27/data/${data._id}`,obj)
    .then((res) => {
        data.quantity = newQuantity;
        const span=document.getElementById(data._id).querySelector("span");
        span.textContent = `${obj.name}  RS:${obj.price} ${obj.quantity}KG`;
      
    })
    .catch((err) => {
        console.log(err);
    });
}
function deletedata(id) {
    axios.delete(`https://crudcrud.com/api/cd509706603341b6bd9853f0c9d95b27/data/${id}`)
    .then((res) => {
        const itemDiv = document.getElementById(id);
        itemDiv.remove();
        updateCount();
    })
    .catch((err) => {
        console.log(err);
    });
}
function updateCount() {
    const items = document.querySelectorAll('#items > div');
    const count_div = document.getElementById("count_items");
    count_div.textContent = `Total: ${items.length}`;
}