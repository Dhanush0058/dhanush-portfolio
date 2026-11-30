import { motion } from 'framer-motion';
import { Award, CheckCircle2 } from 'lucide-react';

const certifications = [
  {
    title: 'Programming in Java',
    issuer: 'NPTEL (National Programme on Technology Enhanced Learning)',
    date: 'NPTEL Certified',
    description:
      'Rigorous certification covering Object-Oriented paradigms, inheritance, polymorphism, multithreading, exception handling, and Java standard library APIs.',
    badge: 'National Certification',
  },
  {
    title: 'Database Management System',
    issuer: 'NPTEL (National Programme on Technology Enhanced Learning)',
    date: 'NPTEL Certified',
    description:
      'Rigorous academic certification covering relational algebra, SQL queries, indexing, normalization, transaction management, and concurrency control.',
    badge: 'National Certification',
  },
  {
    title: 'Cloud Computing',
    issuer: 'NPTEL (National Programme on Technology Enhanced Learning)',
    date: 'NPTEL Certified',
    description:
      'Comprehensive academic certification covering cloud service models (IaaS, PaaS, SaaS), virtualization, cloud architecture, resource management, and distributed cloud security.',
    badge: 'National Certification',
  },
  {
    title: 'Java Programming & DSA Intermediate',
    issuer: 'Apna College',
    date: 'Completed',
    description:
      'In-depth mastery of Object-Oriented Programming, dynamic memory, recursion, linear and non-linear data structures, and algorithmic complexity.',
    badge: 'Programming Specialization',
  },
];

const CertificationsSection = () => {
  return (
    <div className="w-full py-6 md:py-10 flex flex-col justify-center">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
        >
          <div className="section-tag text-[#999999]">
            <span className="w-2 h-2 rounded-full bg-white/70 inline-block"></span>
            06 // CREDENTIALS
          </div>
          <h2 className="section-title text-[#F5F5F5]">CERTIFICATIONS</h2>
          <p className="section-subtitle text-[#999999]">
            Verified academic and professional credentials affirming domain mastery.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.12, delayChildren: 0.1 },
            },
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full"
        >
          {certifications.map((cert) => (
            <motion.div
              key={cert.title}
              variants={{
                hidden: { opacity: 0, y: 40, filter: 'blur(4px)' },
                visible: {
                  opacity: 1,
                  y: 0,
                  filter: 'blur(0px)',
                  transition: { duration: 0.55, ease: [0.25, 1, 0.5, 1] },
                },
              }}
              className="bg-[#161616] border border-white/15 hover:border-white/30 rounded-2xl p-7 sm:p-8 flex flex-col justify-between group transition-colors shadow-[0_10px_30px_rgba(0,0,0,0.4)]"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-neutral-900 border border-white/10 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-colors duration-300">
                    <Award className="w-6 h-6" />
                  </div>
                  <span className="font-mono text-xs font-semibold px-3 py-1 rounded-full bg-white/10 text-neutral-300 border border-white/15">
                    {cert.date}
                  </span>
                </div>

                <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-neutral-300 bg-white/[0.06] px-2.5 py-0.5 rounded-full border border-white/10 mb-2">
                  <CheckCircle2 className="w-3 h-3 text-neutral-400" />
                  <span>{cert.badge}</span>
                </div>

                <h3 className="font-display font-extrabold text-xl text-[#F5F5F5] mb-1 group-hover:text-white transition-colors">
                  {cert.title}
                </h3>
                <p className="font-mono text-xs font-semibold text-[#999999] mb-4">
                  {cert.issuer}
                </p>

                <p className="text-[#999999] text-sm leading-relaxed font-normal">
                  {cert.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default CertificationsSection;
