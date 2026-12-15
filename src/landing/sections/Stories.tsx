import { motion } from 'motion/react';
import { img } from '../assets';
import { FRAMER_EASE } from '../components/anim';
import { SIGNUP_HREF } from '../components/links';
import { Button, Reveal, Section } from '../components/primitives';

/** Enveloppe flottante : arrivée, puis rotation et montée en boucle aller-retour. */
function Envelope({
  className,
  tilt,
  spin,
  delay,
}: {
  className: string;
  tilt: number;
  spin: number;
  delay: number;
}) {
  return (
    <div aria-hidden="true" className={`absolute z-[1] ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ type: 'spring', stiffness: 500, damping: 60, mass: 1, delay }}
      >
        <div style={{ rotate: `${tilt}deg` }}>
          <motion.div
            animate={{ rotate: [0, spin] }}
            transition={{
              duration: 3.5,
              ease: FRAMER_EASE,
              repeat: Infinity,
              repeatType: 'mirror',
            }}
          >
            <motion.img
              src={img.newsletterEnvelope}
              alt=""
              className="al-envelope aspect-[1.46414] w-[70px] rounded-[10px] tab:w-[108px] desk:w-[148px]"
              animate={{ y: [0, -15] }}
              transition={{
                duration: 2.5,
                ease: FRAMER_EASE,
                repeat: Infinity,
                repeatType: 'mirror',
              }}
            />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

export function FinalCall() {
  return (
    <Section id="commencer">
      <Reveal y={60} delay={0.2} className="w-full">
        <div className="al-card relative flex h-[330px] w-full flex-col items-center justify-center gap-2.5 overflow-hidden rounded-3xl p-4 tab:rounded-[20px] tab:p-[30px] desk:h-[370px] desk:p-10">
          <img
            src={img.newsletterRibbon}
            alt=""
            className="absolute -bottom-[73px] -right-[250px] z-0 aspect-[1.4456] w-[442px] tab:-right-[180px] desk:-bottom-[23px] desk:-right-[140px]"
          />
          <img
            src={img.newsletterRibbon}
            alt=""
            className="absolute -left-[250px] -top-[83px] z-0 aspect-[1.4456] w-[442px] rotate-180 tab:-left-[180px] tab:-top-[73px] desk:-left-[140px] desk:-top-[23px]"
          />
          <Envelope
            className="left-[18px] top-[85%] -translate-y-1/2 tab:left-10 tab:top-[51%] desk:left-[70px] desk:top-[48%]"
            tilt={-19}
            spin={16}
            delay={0.4}
          />
          <Envelope
            className="right-[18px] top-[254px] tab:right-10 tab:top-[144px] desk:right-[60px]"
            tilt={9}
            spin={-15}
            delay={0.5}
          />

          <div className="relative z-[2] flex w-full flex-col items-center gap-5 text-center">
            <div className="flex flex-col items-center gap-2.5">
              <h2 className="al-h2 max-w-[450px] text-balance">
                Prêt à faire travailler ton profil&nbsp;?
              </h2>
              <p className="al-p max-w-[270px] text-balance tab:max-w-[320px] desk:max-w-[340px]">
                Crée ton compte, importe ton profil et découvre ce qu’il faut changer pour être
                remarqué.
              </p>
            </div>
            <Button href={SIGNUP_HREF}>Créer mon compte</Button>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
