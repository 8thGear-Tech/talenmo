// import Button from "@/src/components/ui/Button";

// export default function CTASection() {
//   return (
//     <section className="bg-[#0D1B2A] py-20">
//       <div className="max-w-6xl mx-auto px-6">
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
//           {/* Left: Illustration placeholder */}
//           <div className="flex justify-center">
//             <div className="relative w-64 h-64">
//               {/* Chat bubble decorations */}
//               <div className="absolute top-4 left-0 bg-[#1E3A5F] rounded-2xl p-4 w-44 shadow-lg">
//                 <div className="flex gap-1 mb-2">
//                   {[1, 2, 3, 4, 5].map((s) => (
//                     <svg key={s} className="w-3 h-3 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
//                       <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                     </svg>
//                   ))}
//                 </div>
//                 <div className="h-1.5 bg-[#2D5580] rounded w-full mb-1" />
//                 <div className="h-1.5 bg-[#2D5580] rounded w-3/4" />
//               </div>
//               <div className="absolute bottom-4 right-0 bg-[#1E3A5F] rounded-2xl p-4 w-44 shadow-lg">
//                 <div className="h-1.5 bg-[#2D5580] rounded w-full mb-1" />
//                 <div className="h-1.5 bg-[#2D5580] rounded w-2/3" />
//               </div>
//               {/* Central avatar */}
//               <div className="absolute inset-0 flex items-center justify-center">
//                 <div className="w-20 h-20 rounded-full bg-[#4A9EFF]/20 flex items-center justify-center">
//                   <div className="w-14 h-14 rounded-full bg-[#4A9EFF]/30 flex items-center justify-center">
//                     <svg className="w-8 h-8 text-[#4A9EFF]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
//                     </svg>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Right: CTA text */}
//           <div>
//             <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-snug mb-4">
//               Ready to hire the right talent?
//             </h2>
//             <p className="text-gray-400 text-sm mb-8 leading-relaxed">
//               Get started with TalenMo today and find the ideal candidates to drive your
//               business forward.
//             </p>
//             <Button href="/contact" size="lg">
//               Hire Talent →
//             </Button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }


import Button from "@/src/components/ui/Button";
import Image from "next/image";

export default function CTASection() {
  return (
    <section className="bg-[#D6E4F0] py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Illustration */}
          <div className="flex justify-center">
            <div className="relative w-full max-w-sm h-64 md:h-72">
              <Image
                src="/images/ready-to-hire.png"
                alt="TalenMo support illustration"
                fill
                className="object-contain"
              />
            </div>
          </div>

          {/* Text */}
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0D1B2A] leading-snug mb-4">
              Ready to hire the right talent?
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed mb-8">
              Get in touch with TalenMo to discuss your hiring needs and discover how we
              can help your team grow.
            </p>
                <Button href="https://forms.gle/ifZy2fysFkBVUXSR6" size="lg" external>
              Hire Talent →
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}