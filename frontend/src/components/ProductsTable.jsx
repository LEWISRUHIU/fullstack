import React from 'react'

import {
Table,
TableBody,
TableCaption,
TableCell,
// TableFooter,
TableHead,
TableHeader,
TableRow,
} from "@/components/ui/table"
import { useProducts } from '@/hooks/useProducts'
import UpdateProductForm from './UpdateProductForm'
import { formatDate } from '@/lib/utils'
import { DeleteProduct } from './DeleteProduct'

// const invoices = [
//   {
//     product: "INV001",
//     paymentStatus: "Paid",
//     totalAmount: "$250.00",
//     paymentMethod: "Credit Card",
//   },
//   {
//     product: "INV002",
//     paymentStatus: "Pending",
//     totalAmount: "$150.00",
//     paymentMethod: "PayPal",
//   },
//   {
//     product: "INV003",
//     paymentStatus: "Unpaid",
//     totalAmount: "$350.00",
//     paymentMethod: "Bank Transfer",
//   },
//   {
//     product: "INV004",
//     paymentStatus: "Paid",
//     totalAmount: "$450.00",
//     paymentMethod: "Credit Card",
//   },
//   {
//     product: "INV005",
//     paymentStatus: "Paid",
//     totalAmount: "$550.00",
//     paymentMethod: "PayPal",
//   },
//   {
//     product: "INV006",
//     paymentStatus: "Pending",
//     totalAmount: "$200.00",
//     paymentMethod: "Bank Transfer",
//   },
//   {
//     product: "INV007",
//     paymentStatus: "Unpaid",
//     totalAmount: "$300.00",
//     paymentMethod: "Credit Card",
//   },
// ]
function ProductsTable() {
 
    const {isLoaing,error,products=[]}= useProducts()
    console.log(products)


  return (
    <div className='bg-white h-full w-full'>

    <Table>
      <TableCaption>A list of your recent invoices.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-25">Name</TableHead>
          <TableHead>Price</TableHead>
          <TableHead>Quantity</TableHead>
          <TableHead>Updated On</TableHead>

      
        </TableRow>
      </TableHeader>
      <TableBody>
        {products?.map((product) => (
          <TableRow key={product._id}>
            <TableCell className="font-medium">{product?.name}</TableCell>
            <TableCell>{product?.price}</TableCell>
            <TableCell>{product?.quantity}</TableCell>
            <TableCell>{formatDate(product?.createdAt)}</TableCell>
            <TableCell className={"text-right flex items-center gap-2"}>
              
              <UpdateProductForm product={product} />
              

              

              <DeleteProduct id={product._id}/>
            </TableCell>
             

            
          </TableRow>
        ))}
      </TableBody>
    
    </Table>
    </div>
  )
}



export default ProductsTable