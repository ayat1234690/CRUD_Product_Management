let title=document.getElementById('title')
let price=document.getElementById('price')
let taxes=document.getElementById('taxes')
let ads=document.getElementById('ads')
let discount=document.getElementById('discount')
let count=document.getElementById('count')
let category=document.getElementById('category')
let total=document.getElementById('total')
let submit=document.getElementById('submit')
let mood='create';
let tmp;
 //get total
function getTotal(){
    if(price.value !=''){
        let result=(+price.value + +taxes.value + +ads.value)
        - +discount.value
        total.innerHTML=result
        total.style.background='#040'
    }else{
        total.innerHTML='';
        total.style.background=' #a00d02'

    }

}


//create product
let datapro;
if(localStorage.product !=null){
    datapro=JSON.parse(localStorage.product)
}else{
    datapro=[];
}

submit.onclick=function(){
    let newPro={
        title:title.value.toLowerCase(),
        price:price.value,
        taxes:taxes.value,
        ads:ads.value,
        discount:discount.value,
        count:count.value,
        category:category.value.toLowerCase(),
        total:total.innerHTML,
    }
    if(title.value!='' &&price.value!=''&&category.value!=''&&newPro.count<100){
          if(mood=='create'){
         if(newPro.count>1){
        for(let i=0;i<newPro.count;i++){
            datapro.push(newPro);

        }
    }else{
         datapro.push(newPro);
           
    }
    }else{
          datapro[tmp]=newPro;
          mood='create';
          submit.innerHTML='create';
          count.style.display='block';
    }
clear();
    }

   
     
    localStorage.setItem('protect',JSON.stringify( datapro))
    
    Showdata();

}


function clear(){
        title.value='';
        price.value='';
        taxes.value='';
        ads.value='';
        discount.value='';
        count.value='';
        category.value='';
        total.innerHTML='';


}

//read
function Showdata(){
    getTotal();
    let table='';
    for(let i=0;i<datapro.length;i++){
        table+= `
         <tr>
                        <td>${i+1}</td>
                        <td>${datapro[i].title}</td>
                        <td> ${datapro[i].price}</td>
                        <td> ${datapro[i].taxes}</td>
                        <td> ${datapro[i].ads}</td>
                        <td> ${datapro[i].discount}</td>
                        <td> ${datapro[i].total}</td>
                        <td> ${datapro[i].category}</td>
                        <td><button id="update" onclick="updateElement(${i})">Update</button></td>
                        <td><button onclick="deleteData(${i})" id="delete">Delete</button></td>
                    </tr>
        `;
    }
    document.getElementById('tbody').innerHTML=table;
    let btndeleteAll=document.getElementById('deleteAll');
    if(datapro.length>0){
        btndeleteAll.innerHTML=`
         <button onclick="deleteAll()">Delete All(${datapro.length})</button>
        `
    }else{
         btndeleteAll.innerHTML='';
    }

}
Showdata();


// delete
function deleteData(i){
    datapro.splice(i,1);
    localStorage.product=JSON.stringify(datapro);
    Showdata()
}

function deleteAll(){
    localStorage.clear();
    datapro.splice(0);
    Showdata();
}
 
//update
function updateElement(i){
    title.value=datapro[i].title;
    price.value=datapro[i].price;
    taxes.value=datapro[i].taxes;
    ads.value=datapro[i].ads;
    discount.value=datapro[i].discount;
    getTotal();
    count.style.display='none';
    category.value=datapro[i].category;
    submit.innerHTML=`Update`
    mood='update';
    tmp=i;
    scroll({
        top:0,
        behavior:'smooth'
        
    })

}

 //search
 let searchMood='title';
 function getSearchMood(id){
    if(id=='searchTitle'){
        let search=document.getElementById('search')
        searchMood='title'
        search.placeholder='Search By Title'

    }else{
        searchMood='category';
        search.placeholder='Search By Category'
    }
search.focus();
search.value='';
Showdata();
 }


 function searchData(value){
    let table='';
    for(let i=0;i<datapro.length;i++){
        if(datapro[i].title.includes(value.toLowerCase())){
             table+= `
                    <tr>
                        <td>${i+1}</td>
                        <td>${datapro[i].title}</td>
                        <td> ${datapro[i].price}</td>
                        <td> ${datapro[i].taxes}</td>
                        <td> ${datapro[i].ads}</td>
                        <td> ${datapro[i].discount}</td>
                        <td> ${datapro[i].total}</td>
                        <td> ${datapro[i].category}</td>
                        <td><button id="update" onclick="updateElement(${i})">Update</button></td>
                        <td><button onclick="deleteData(${i})" id="delete">Delete</button></td>
                    </tr>
        `;
        }else{
            for(let i=0;i<datapro.length;i++){
        if(datapro[i].category.includes(value.toLowerCase())){
             table+= `
                    <tr>
                        <td>${i+1}</td>
                        <td>${datapro[i].title}</td>
                        <td> ${datapro[i].price}</td>
                        <td> ${datapro[i].taxes}</td>
                        <td> ${datapro[i].ads}</td>
                        <td> ${datapro[i].discount}</td>
                        <td> ${datapro[i].total}</td>
                        <td> ${datapro[i].category}</td>
                        <td><button id="update" onclick="updateElement(${i})">Update</button></td>
                        <td><button onclick="deleteData(${i})" id="delete">Delete</button></td>
                    </tr>
        `;
        }
    }

        }
       document.getElementById('tbody').innerHTML=table;
    }
    
 }


 