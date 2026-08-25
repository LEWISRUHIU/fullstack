import ProductForm from '@/components/ProductForm'
import ProductsTable from '@/components/ProductsTable'

function Products() {
  return (
    <div className='bg-white h-screen w-full'>
      <ProductForm/>
      <ProductsTable/>
    </div>
  )
}

export default Products