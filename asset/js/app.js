const c1 = console.log;
const productform = document.getElementById('productform')
const title = document.getElementById('title')
const description = document.getElementById('description')
const price = document.getElementById('price')
const image = document.getElementById('image')
const rating = document.getElementById('rating')
const count = document.getElementById('Count')
const category = document.getElementById('category')
const productcontainer = document.getElementById('productcontainer')
const Addproduct = document.getElementById('Addproduct')
const Updateproduct = document.getElementById('Updateproduct')
const spinner = document.getElementById('spinner')

let prodArr= []

let base_url =  `https://fakestoreapi.com/products`

function Snackbar(msg,icon){
    Swal.fire({
        title:msg,
        icon: icon,
        timer : 3000
    })
}

function fetchprod(){
    spinner.classList.remove('d-none')
    let xhr = new XMLHttpRequest()

    xhr.open('GET',base_url)
    xhr.send(null)
    xhr.onload = function(){
        if(xhr.status >= 200 && xhr.status <= 299){
            prodArr = JSON.parse(xhr.response)
            c1(prodArr)
             createnewcard(prodArr)

        }
        spinner.classList.add('d-none')
    }
}
fetchprod()

function prodrating(rate){
    if(rate>=4){
        return 'badge-success'
    }else if(rate>=2 ){
        return 'badge-secondary'
    }else{
        return 'badge-danger'
    }
}

function createnewcard(arr){
    let result = ''
    arr.forEach(ele=>{
        result += `<div class="col-md-4 my-4" id= ${ele.id}>
					<div class="card h-100">
						<div class="card-header bg-info text-white">
							<div class="row d-flex justify-content-between align-items-center">
								<div class="col-md-8">
									<h2>${ele.title}</h2>
								</div>
								<div class="col-md-3 offset-md-1">
									<span class="badge ${prodrating(ele.rating.rate)}">${ele.rating.rate}</span>
								</div>
							</div>
						</div>
						<div class="card-body p-0">
							<div class="row shadow p-3 mb-5 bg-white rounded m-0">
								<div class="col-md-10">
									<strong>${ele.description}</strong>
								</div>
							</div>
							<div class="row justify-content-between mb-3">
								<div class="col-md-8 h-100">
									<img src="${ele.image}" alt="">
								</div>
								<div class="col-md-4">
									<div class="row">
										<div class="col-md-12 text-center ">
											<strong>${ele.title}</strong>
											<strong>Price</strong>
											<div>
												<strong>$${ele.price}</strong>
											</div>
												<strong class="text-danger">Only ${ele.rating.count} left !!</strong>

											<div class="mt-3">
												<button class="btn-sm btn-primary">ADD TO CART </button>
											</div>
											
										</div>
									</div>
								</div>
							</div>
						</div>
						<div class="card-footer bg-info text-white d-flex justify-content-between align-items-center">
							<button class="btn btn-sm btn-primary" onclick="Onedit(${ele.id})">Edit</button>
							<button class="btn btn-sm btn-danger" onclick="Onremove(${ele.id})">Remove</button>

						</div>
					</div>
				</div>`
    })
    productcontainer.innerHTML=result
    
}

function onsubmit(eve){
         spinner.classList.remove('d-none')
		 eve.preventDefault()

		 let NEW_PRODUCT ={
        title : title.value,
        description : description.value,
        price : price.value,
        image : image.value,
        category : category.value,
        rating : {
            rate : rating.value,
            count : count.value
        }
    }
	let xhr = new XMLHttpRequest()

    xhr.open('POST',base_url)

    xhr.send(JSON.stringify(NEW_PRODUCT))

    xhr.onload = function () {
        if(xhr.status >= 200 && xhr.status <= 299){
            let res = JSON.parse(xhr.response)

            NEW_PRODUCT.id = res.id
               prodArr.unshift(NEW_PRODUCT)
            createcard(NEW_PRODUCT,res)

            Snackbar(`The New Product with id ${res.id} is Added Successfully!!`,'success')

        }


        spinner.classList.add('d-none')

    }


	
}

function createcard(NEW_PRODUCT,res){
    let div = document.createElement('div')
    div.className = `col-md-4 my-4`
    div.id = res.id

    div.innerHTML =`<div class="card h-100">
						<div class="card-header bg-info text-white">
							<div class="row d-flex justify-content-between align-items-center">
								<div class="col-md-8">
									<h2>${NEW_PRODUCT.title}</h2>
								</div>
								<div class="col-md-3 offset-md-1">
									<span class="badge ${prodrating(NEW_PRODUCT.rating.rate)}">${NEW_PRODUCT.rating.rate}</span>
								</div>
							</div>
						</div>
						<div class="card-body p-0">
							<div class="row shadow p-3 mb-5 bg-white rounded m-0">
								<div class="col-md-10">
									<strong>${NEW_PRODUCT.description}</strong>
								</div>
							</div>
							<div class="row justify-content-between mb-3">
								<div class="col-md-8 h-100">
									<img src="${NEW_PRODUCT.image}" alt="">
								</div>
								<div class="col-md-4">
									<div class="row">
										<div class="col-md-12 text-center ">
											<strong>${NEW_PRODUCT.title}</strong>
											<strong>Price</strong>
											<div>
												<strong>$${NEW_PRODUCT.price}</strong>
											</div>
												<strong class="text-danger">Only ${NEW_PRODUCT.rating.count} left !!</strong>

											<div class="mt-3">
												<button class="btn-sm btn-primary">ADD TO CART</button>
											</div>
											
										</div>
									</div>
								</div>
							</div>
						</div>
						<div class="card-footer bg-info text-white d-flex justify-content-between align-items-center">
							<button class="btn btn-sm btn-primary" onclick="Onedit(${res.id})">Edit</button>
							<button class="btn btn-sm btn-danger" onclick="Onremove(${res.id})">Remove</button>

						</div>
					</div>`


    productcontainer.prepend(div)

    productform.reset()
}


function Onedit(id){

    let editId = id

    localStorage.setItem('EditId',editId)

    let EDIT_OBJ = prodArr.find(
        ele => String(ele.id) === String(editId)
    )

    if(!EDIT_OBJ){
        Snackbar('Product Not Found','error')
        return
    }

    title.value = EDIT_OBJ.title
    category.value = EDIT_OBJ.category
    description.value = EDIT_OBJ.description
    price.value = EDIT_OBJ.price
    image.value = EDIT_OBJ.image
    rating.value = EDIT_OBJ.rating.rate
    count.value = EDIT_OBJ.rating.count

    Addproduct.classList.add('d-none')
    Updateproduct.classList.remove('d-none')
}
function onupdate(){
    spinner.classList.remove('d-none')

    let UPDATE_ID = localStorage.getItem('EditId')

    let div= document.getElementById(UPDATE_ID)

    let updateObj ={
        title : title.value,
        description : description.value,
        price : price.value,
        image : image.value,
        category : category.value,
        rating : {
            rate : rating.value,
            count : count.value
        },
        id : UPDATE_ID
    }

    let updateUrl = `${base_url}/${UPDATE_ID}`

    let index = prodArr.findIndex(
    ele => String(ele.id) === String(UPDATE_ID)
)

if(index !== -1){
    prodArr[index] = updateObj
}

    let xhr = new XMLHttpRequest()
    xhr.open('PUT',updateUrl)

    xhr.send(JSON.stringify(updateObj))

    xhr.onload =function () {
        if(xhr.status >= 200 && xhr.status <= 299){
            let div= document.getElementById(UPDATE_ID)

            div.innerHTML =`<div class="card h-100">
					<div class="card-header bg-info text-white">
							<div class="row d-flex justify-content-between align-items-center">
								<div class="col-md-8">
									<h2>${updateObj.title}</h2>
								</div>
								<div class="col-md-3 offset-md-1">
									<span class="badge ${prodrating(updateObj.rating.rate)}">${updateObj.rating.rate}</span>
								</div>
							</div>
						</div>
						<div class="card-body p-0">
							<div class="row shadow p-3 mb-5 bg-white rounded m-0">
								<div class="col-md-10">
									<strong>${updateObj.description}</strong>
								</div>
							</div>
							<div class="row justify-content-between mb-3">
								<div class="col-md-8">
									<img src="${updateObj.image}" alt="">
								</div>
								<div class="col-md-4">
									<div class="row">
										<div class="col-md-12 text-center ">
											<strong>${updateObj.title}</strong>
											<strong>Price</strong>
											<div>
												<strong>$${updateObj.price}</strong>
											</div>
												<strong class="text-danger">Only ${updateObj.rating.count} left !!</strong>

											<div class="mt-3">
												<button class="btn-sm btn-primary">ADD TO CART <i class="fa-solid fa-cart-shopping  text-warning"></i></button>
											</div>
											
										</div>
									</div>
								</div>
							</div>
						</div>
						<div class="card-footer bg-info text-white d-flex justify-content-between align-items-center">
							<button class="btn btn-sm btn-primary" onclick="Onedit(${UPDATE_ID})">Edit</button>
							<button class="btn btn-sm btn-danger" onclick="Onremove(${UPDATE_ID})">Remove</button>

						</div>
					</div>`

            productform.reset()
            Addproduct.classList.remove('d-none')
            Updateproduct.classList.add('d-none')
            Snackbar(`The  Product with id ${UPDATE_ID} is Updated Successfully!!`,'success')
}
        spinner.classList.add('d-none')

    }

}

function Onremove(id){
    spinner.classList.remove('d-none')
    let removeId = id
    Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!"
    }).then((result) => {
    if (result.isConfirmed){
            
        let REMOVE_URL = `${base_url}/${removeId}`

        let xhr = new XMLHttpRequest()

        xhr.open('DELETE',REMOVE_URL)

        xhr.send(null)

        xhr.onload =function (){
            if(xhr.status >= 200 && xhr.status <= 299){
                let div = document.getElementById(removeId)

                prodArr = prodArr.filter(
                ele => String(ele.id) !== String(removeId)
                )
                div.remove()


                Snackbar(`The  Product with id ${removeId} is Removed  Successfully!!`,'success')


            }
            spinner.classList.add('d-none')

        }
    }else {
        spinner.classList.add('d-none')   
    }
    });
}
productform.addEventListener('submit',onsubmit)
Updateproduct.addEventListener('click',onupdate)
