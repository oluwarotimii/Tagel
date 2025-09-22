import Image from "next/image";

export function TAge() {
  return (
    <div className="flex items-center justify-center">
      <Image 
        src="/TAGE.gif" 
        alt="TAGE IT - Data Analytics & Data Science Training" 
        width={400} 
        height={400} 
        className="w-full h-auto max-w-full"
      />
    </div>
  );
}