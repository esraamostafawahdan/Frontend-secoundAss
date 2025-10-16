var bookInputName=document.getElementById("bookName")
var bookInputUrl=document.getElementById("bookUrl")
// console.log(bookInputName,bookInputUrl);
 var arrdata=[]
 if(localStorage.getItem("data")!=null)
 {
    arrdata=JSON.parse(localStorage.getItem("data"))
    display()
 }
function submit()
{
    if(valform(bookInputName)
    &&valform(bookInputUrl))
{
     var objdata={
        name:bookInputName.value ,
        url:bookInputUrl.value
    }

    arrdata.push(objdata);
    localStorage.setItem("data",JSON.stringify(arrdata))
    // console.log(arrdata);

    clear()
    display()
}
else{
    Swal.fire("SweetAlert2 is working!");
}
   
    

}
function clear()
{
    bookInputName.value=null
    bookInputUrl.value=null
    bookInputName.classList.remove("is-valid")
    bookInputUrl.classList.remove("is-valid")
}
function display(){
    var cartona=``
    for(var i=0;i<arrdata.length;i++)
    {
        cartona+=`
         <tr>
      <th scope="row">${i}</th>
      <td>${arrdata[i].name}</td>
   <td class=""><button class="btn btn-success  " ><i class="fa-solid fa-eye"></i> <a href="${arrdata[i].url}" class="text-decoration-none text-white" target="_blank">Visit</a></button></td>
      <td><button class="btn btn-danger  " onclick="delette(${i})"><i class="fa-solid fa-trash"></i> Delete</button></td>
    </tr>`
    }

    document.getElementById("tdata").innerHTML=cartona
}
function delette(index)
{
    arrdata.splice(index,1)
     localStorage.setItem("data",JSON.stringify(arrdata))
     display()

}

function valform(ele)
{
    var regex={
        bookName:/^[A-Z][a-z0-9_A-Z]{2,}$/,
        bookUrl:/^(ftp|https|http):\/\/.{1,}\.com$/
    }
    if(regex[ele.id].test(ele.value))
    {
        console.log("valid");
        
        ele.classList.remove("is-invalid")
        ele.classList.add("is-valid")
        return true
    }
    else{
          console.log("invalid");
        
        ele.classList.remove("is-valid")
        ele.classList.add("is-invalid")
        return false

    }
}
// https://hello.com