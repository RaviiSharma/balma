
import AdCard from "@/components/AdCard";
export const metadata = {title:"Advertise | balma"};

const ads = [
     {
    id: 1,
    image: "/advertise-1.jpg",
    alt: "Couple embracing and smiling",
    label: "Category",
    title: "The standard Lorem Ipsum passage, used since the 1500s. The standard Lorem ipsum passage",
    text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
    cta: "Learn more",
    href: "#",
  },
  {
    id: 2,
    image: "/advertise-2.jpg",
    alt: "Black and white portrait",
    label: "Category",
    title: "The standard Lorem Ipsum passage, used since the 1500s. The standard Lorem ipsum passage",
    text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
    cta: "Learn more",
    href: "#",
  },
  {
    id: 3,
    image: "/advertise-3.jpg",
    alt: "Two people with a rainbow flag",
    label: "Category",
    title: "The standard Lorem Ipsum passage, used since the 1500s. The standard Lorem ipsum passage",
    text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
    cta: "Learn more",
    href: "#",
  },
]

export default function advertise(){
    const [featured, ...rest] = ads;


    return (
        <main className="mx-auto w-[90%] max-w-5xl space-y-14 py-12">
            <AdCard ad ={featured} featured/>

            <div className="grid gap-10 md:grid-cols-2">
                {rest.map((ad)=>(
                    <AdCard key={ad.id} ad={ad}/>
                ))}
            </div>
        </main>
    )
}