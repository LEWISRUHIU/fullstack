import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState } from "react"

export default function ProductForm() {
  const[name,setName]=useState("")
  const[quantity,setQuantity]=useState("")
  const[price,setPrice]=useState("")

 async function handleSubmit(e){
  e.preventDefault()
  if(!name || !quantity || !price) return;
  const res = await fetch("http://localhost:4000/api/products",{
    method:"POST",
    headers: {
      "Content-Type": "application/json"
    },
    body:JSON.stringify({
      name,
      quantity,
      price
    }) 
  });
  if(!res.ok)throw new Error("failed to create product")
    const data = await res.json()
  console.log(data)


  }
  return (
    <Dialog>
        <DialogTrigger asChild>
          <Button  className={"bg-blue-500  px-24 cursor-pointer hover:bg-blue-600 "}>Open</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-sm bg-blue-600 ">
      <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription className={"text-white"}>
              Make changes to your profile here. Click save when you&apos;re
              done.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" defaultValue="Pedro Duarte" value={name} onChange={(e)=>setName(e.target.value)} />
            </Field>
            <Field>
              <Label htmlFor="quantity">Quantity</Label>
              <Input id="quantity" name="quantity" defaultValue="@peduarte" value={quantity} onChange={(e)=>setQuantity(e.target.value)}/>
            </Field>
            <Field>
              <Label htmlFor="price">Price</Label>
              <Input id="price" name="price" defaultValue="@peduarte" value={price} onChange={(e)=>setPrice(e.target.value)}/>
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit" className={"hover:bg-green-800 bg-green-300 p-4 hover:shadow-[0_0_5px_green,0_0_5px_green] "} >Save changes</Button>
          </DialogFooter>
      </form>
        </DialogContent>
    </Dialog>
  )
}
