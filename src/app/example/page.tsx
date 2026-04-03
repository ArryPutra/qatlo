import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { LuEye, LuGlobe, LuMail, LuMapPin, LuPhone, LuSearch } from "react-icons/lu";

export default function Example() {
  return (
    <main className="bg-slate-50 min-h-screen w-full flex flex-col">
      {/* banner image */}
      <Image
        src={'/images/example/banner-image.jpg'}
        alt="Banner Image"
        width={1920}
        height={1080}
        className="w-full h-60 object-cover" />

      <div className="px-5 -mt-16 relative">
        <div className="w-full max-w-7xl mx-auto">
          {/* profile */}
          <div className="bg-white p-6 shadow-xl rounded-2xl flex gap-8
            max-sm:flex-col">
            <Image
              src={'/images/example/banner-image.jpg'}
              alt="Profile Image"
              width={1920}
              height={1080}
              className="w-32 h-32 object-cover rounded-xl shadow-md" />

            <div className="space-y-2">
              <h1 className="font-bold text-2xl">Restoran Arry</h1>
              <div className="flex items-center text-gray-500">
                <LuEye />
                <span className="text-sm ml-2">999 views</span>
              </div>
              <p className="text-sm">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Vero voluptas sed mollitia saepe ipsa quis, voluptatem eaque quasi nisi aperiam repellat vel repellendus qui accusamus.</p>

              <Separator className="my-5" />

              <div className="grid grid-cols-2 text-gray-500 gap-3
              max-sm:grid-cols-1">
                <section className="flex gap-3 items-center">
                  <LuMapPin />
                  <span className="text-sm">Kel. Landasan Ulin Timur</span>
                </section>
                <section className="flex gap-3 items-center">
                  <LuPhone />
                  <span className="text-sm">0812-3456-7890</span>
                </section>
                <section className="flex gap-3 items-center">
                  <LuMail />
                  <span className="text-sm">info@myshop.co.id</span>
                </section>
                <section className="flex gap-3 items-center">
                  <LuGlobe />
                  <span className="text-sm">https://myshop.co.id</span>
                </section>
              </div>
            </div>
          </div>

          <div className="mt-12">
            <h1 className="text-2xl font-bold">Product List</h1>
            <h2 className="text-sm mt-1 text-gray-700">Ditemukan 1 dari 10 produk</h2>
          </div>

          <InputGroup className="mt-6">
            <InputGroupInput placeholder="Search..." />
            <InputGroupAddon className="pr-1">
              <LuSearch />
            </InputGroupAddon>
          </InputGroup>

          <div className="flex gap-3 mt-6">
            <Button>All (3)</Button>
            <Button variant={'outline'}>Food</Button>
            <Button variant={'outline'}>Drink</Button>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6">
            <Card className="relative mx-auto w-full max-w-sm pt-0">
              <div className="absolute inset-0 z-30 aspect-video" />
              <img
                src="/images/example/banner-image.jpg"
                alt="Event cover"
                className="relative z-20 aspect-video w-full object-cover"
              />
              <CardHeader>
                <CardAction>
                  <Badge variant="secondary">Featured</Badge>
                </CardAction>
                <CardTitle>Design systems meetup</CardTitle>
                <CardDescription>
                  A practical talk on component APIs, accessibility, and shipping
                  faster.
                </CardDescription>
              </CardHeader>
              <CardFooter>
                <Button className="w-full">View Event</Button>
              </CardFooter>
            </Card>
          </div>
        </div>

      </div>

      <div className="mt-12"></div>
      <footer className="mt-auto bg-slate-900 h-full p-5">
        footer
      </footer>
    </main>
  )
}