import Image from "next/image"

const team = [
  { name: "Tanishka Sehgal", role: "Chief Scientific Officer", img: "/images/team-member-3.jpg" },
  { name: "Ishaan Malpani", role: "Chief Executive Officer", img: "/images/team-member-1.jpg" },
  { name: "Aryan Chhabra", role: "Chief Business Officer", img: "/images/team-member-2.jpg" },
]

export default function TeamGrid() {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-4">
      {team.map((m) => (
        <div key={m.name} className="rounded-[28px] border border-border bg-white p-7">
          <Image
            src={m.img}
            alt={m.name}
            width={480}
            height={480}
            className="mb-4 aspect-square w-full rounded-[20px] object-cover object-top"
          />
          <h3 className="text-[22px]">{m.name}</h3>
          <p>{m.role}</p>
        </div>
      ))}
    </div>
  )
}
