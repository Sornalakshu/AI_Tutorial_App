
import React from 'react';

const REVIEWS = [
  {
    name: "Alex Johnson",
    role: "Engineering Student",
    text: "Lumina explained Thermodynamics concepts that my professor couldn't get through to me in 4 months. Absolute game changer.",
    img: "https://picsum.photos/seed/alex/100/100"
  },
  {
    name: "Sarah Chen",
    role: "High School Junior",
    text: "The SAT prep module is insane. My practice scores went up 200 points in just three weeks of using the AI tutor.",
    img: "https://picsum.photos/seed/sarah/100/100"
  },
  {
    name: "Marcus Thorne",
    role: "Med Student",
    text: "I use Lumina to quiz myself on anatomy. It's like having a study partner that knows literally everything.",
    img: "https://picsum.photos/seed/marcus/100/100"
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-white border-t border-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-indigo-600 font-bold uppercase tracking-widest text-sm mb-4">Success Stories</h2>
        <h3 className="text-4xl font-extrabold text-slate-900 mb-16">Trusted by 50,000+ Learners</h3>
        
        <div className="grid md:grid-cols-3 gap-8">
          {REVIEWS.map((review, i) => (
            <div key={i} className="p-8 rounded-3xl bg-slate-50 text-left space-y-4">
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(5)].map((_, j) => (
                  <svg key={j} className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-slate-600 italic">"{review.text}"</p>
              <div className="flex items-center gap-3 pt-4 border-t border-slate-200">
                <img src={review.img} className="w-10 h-10 rounded-full" alt={review.name} />
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{review.name}</h4>
                  <p className="text-slate-500 text-xs">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
