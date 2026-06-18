let title = document.getElementById('title');
let price = document.getElementById('price');
let tax = document.getElementById('tax');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category = document.getElementById('category');
let submit = document.getElementById('submit');
let mode = 'create';
let tmp;
let searchMood = 'title';

// get total
function getTotal(){
    if(price.value != ''){
        let result = (+price.value + +tax.value + +ads.value) - +discount.value;
        total.innerHTML = result;
        total.style.background = '#040';
    }else{
        total.innerHTML = '';
        total.style.background = 'red';
    }
}

//create product
let dataPro;
if(localStorage.product != null){
    dataPro = JSON.parse(localStorage.product);
}else{
    dataPro = [];
}

submit.onclick = function(){
    let newPro = {
        title: title.value.toLowerCase(),
        price: price.value,
        tax: tax.value,
        ads: ads.value,
        discount: discount.value,
        total: total.innerHTML,
        count: count.value,
        category: category.value.toLowerCase(),
    }
    //clean data
    if(title.value != '' && price.value != '' && category.value != '' && newPro.count < 100){
        if(mode === 'create'){
            dataPro.push(newPro);

        }else{
            dataPro[tmp] = newPro;
            mode = 'create';
            submit.innerHTML = 'Create';
        }    
    }else{
        alert('Please fill in all required fields and ensure count is less than 100.');
        return;
    }

    // save localStorage
    localStorage.setItem('product', JSON.stringify(dataPro));
    clearData();
    showData();
}


// clear inputs
function clearData(){
    title.value = '';
    price.value = '';
    tax.value = '';
    ads.value = '';
    discount.value = '';
    total.innerHTML = '';
    count.value = '';
    category.value = '';
}

// read
function showData(){
    let table = '';
    for(let i = 0; i < dataPro.length; i++){
        table += `
        <tr>
            <td>${i+1}</td>
            <td>${dataPro[i].title}</td>
            <td>${dataPro[i].price}</td>
            <td>${dataPro[i].tax}</td>
            <td>${dataPro[i].ads}</td>
            <td>${dataPro[i].discount}</td>
            <td>${dataPro[i].total}</td>
            <td>${dataPro[i].category}</td>
            <td>${dataPro[i].count}</td>
            <td><button onclick="updateData(${i})" id="update">update</button></td>
            <td><button onclick="deleteOne(${i})" id="deleteOne">  -1  </button></td>
        </tr>
        `;
    }


    document.getElementById('tbody').innerHTML = table;
    let deleteAllBtn = document.getElementById('deleteAll');
    if(dataPro.length > 0){
        deleteAllBtn.innerHTML = `<button onclick='deleteAll()'>delete All</button>`;
    }else{
        deleteAllBtn.innerHTML = '';
    }
}
showData();

// count

// delete one
function deleteOne(i){
    if(dataPro[i].count > 1){
        dataPro[i].count--;
        localStorage.product = JSON.stringify(dataPro);
        showData();
    }else{
        dataPro.splice(i, 1);
        localStorage.product = JSON.stringify(dataPro);
        showData();
    }
}

function deleteAll(){
    localStorage.clear();
    dataPro.splice(0);
    showData();
}

// update
function updateData(i){
    title.value = dataPro[i].title;
    price.value = dataPro[i].price;
    tax.value = dataPro[i].tax;
    ads.value = dataPro[i].ads;
    discount.value = dataPro[i].discount;
    total.innerHTML = dataPro[i].total;
    count.value = dataPro[i].count;
    category.value = dataPro[i].category;
    submit.innerHTML = 'update';
    mode = 'update';
    tmp = i;
    scroll({
        top:0,
        behavior: 'smooth',
    })
    getTotal();
}

// search
function getSearchMode(id){
    let search = document.getElementById('search');
    if(id === 'searchTitle'){
        searchMood = 'title';
    }else{
        searchMood = 'category';
    }
    search.placeholder = 'Search By '+ searchMood;
    search.focus();
    search.value = '';
    showData();
}

function searchData(value){
    let table = '';
    for(let i = 0; i < dataPro.length; i++){
        if(searchMood === 'title'){
            if(dataPro[i].title.includes(value.toLowerCase())){
                table += `
                    <tr>
                        <td>${i}</td>
                        <td>${dataPro[i].title}</td>
                        <td>${dataPro[i].price}</td>
                        <td>${dataPro[i].tax}</td>
                        <td>${dataPro[i].ads}</td>
                        <td>${dataPro[i].discount}</td>
                        <td>${dataPro[i].total}</td>
                        <td>${dataPro[i].category}</td>
                        <td>${dataPro[i].count}</td>
                        <td><button onclick="updateData(${i})" id="update">update</button></td>
                        <td><button onclick="deleteOne(${i})" id="deleteOne">  -1  </button></td>
                    </tr>
                `;
            }
        }else{
            if(dataPro[i].category.includes(value.toLowerCase())){
                table += `
                    <tr>
                        <td>${i}</td>
                        <td>${dataPro[i].title}</td>
                        <td>${dataPro[i].price}</td>
                        <td>${dataPro[i].tax}</td>
                        <td>${dataPro[i].ads}</td>
                        <td>${dataPro[i].discount}</td>
                        <td>${dataPro[i].total}</td>
                        <td>${dataPro[i].category}</td>
                        <td>${dataPro[i].count}</td>
                        <td><button onclick="updateData(${i})" id="update">update</button></td>
                        <td><button onclick="deleteOne(${i})" id="deleteOne">  -1  </button></td>
                    </tr>
                `;
            }
        }
    }
    document.getElementById('tbody').innerHTML = table;

}
