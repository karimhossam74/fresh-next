

export async function handleSingleProducts(prodId:string){
    try{
    const data = await fetch(`https://ecommerce.routemisr.com/api/v1/products/${prodId}`,{
        cache:'no-store' //ssr
    })
    const res = await data.json()
    return res?.data
   } catch(error){
    return error
}
}

