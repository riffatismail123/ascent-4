// src/app/page.tsx
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-linear-to-br from-sky-50 via-pink-300 to-slate-100 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 flex items-center justify-center p-6">
      
      <section className="max-w-5xl w-full bg-white dark:bg-slate-900/70 backdrop-blur rounded-2xl shadow-xl p-8">
        
        <h1 className="text-3xl md:text-4xl text-red-800 font-bold text-center mb-4">
          Welcome <br />
          <span className="text-sky-500">Generative AI Expert</span>
        </h1>

        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          RIFFAT ISMAIL
        </h2>

        <p className="text-center text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-10">
          We design and deploy strategic AI solutions that create new revenue,
          automate complex tasks, and unlock unprecedented creativity.
          Integrate robust solutions into your workflow.
        </p>

        {/* Testimonial Card */}
        <figure className="bg-slate-300 dark:bg-slate-800 rounded-xl p-8 mb-10">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10">
            
            <img
              className="w-24 h-24 md:w-40 md:h-40 rounded-full object-cover"
              src="/aiv8.jpg"
              alt="Profile"
            />

            <div className="max-w-sm text-center">
              <blockquote>
                <p className="text-justify font-medium leading-relaxed">
                  Building AI solutions that scale responsibly and
                  intelligently for modern businesses.
                </p>
              </blockquote>

              <figcaption className="mt-4 font-bold">
                <div className="text-sky-700 dark:text-sky-400">
                  Riffat Ismail
                </div>
                <div className="text-slate-700 dark:text-slate-500">
                  Generative AI Engineer, PAIB
                </div>
              </figcaption>
            </div>

            <img
              className="w-24 h-24 md:w-40 md:h-40 rounded-full object-cover"
              src="/aiv5.jpg"
              alt=""
              
            />
          </div>
        </figure>

        <div className="flex justify-center">
          <Link
            href="/feedback"
            className="px-6 py-3 rounded-xl bg-sky-500 text-white font-medium shadow hover:bg-sky-600 transition"
          >
            Give Feedback
          </Link>
        </div>

      </section>
    </main>
  );
}
