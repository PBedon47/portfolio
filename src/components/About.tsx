'use client'

import { GraduationCap, Rocket, Bot, Users } from 'lucide-react'

const stats = [
  { value: '7', label: 'Proyectos destacados' },
  { value: '8+', label: 'Practicantes liderados' },
  { value: '2', label: 'Empresas' },
  { value: '1', label: 'Plataforma de delivery en producción' },
]

const tags = [
  { icon: GraduationCap, label: 'Ing. Software con IA' },
  { icon: Users, label: 'Liderazgo de equipos' },
  { icon: Rocket, label: 'Proyectos en producción' },
  { icon: Bot, label: 'IA + Frontend' },
]

export default function About() {
  return (
    <section id="about" style={{ padding: '100px 0', background: '#fff', borderTop: '1px solid #e8eaed' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px,1fr))', gap: '72px', alignItems: 'center' }}>

          <div>
            <div className="section-label">Sobre mí</div>
            <h2 style={{ fontSize: 'clamp(28px,4vw,44px)', marginBottom: '20px' }}>
              Construyo interfaces<br />que <span style={{ color: '#2563eb' }}>importan.</span>
            </h2>
            <p style={{ color: '#5a6272', lineHeight: 1.8, marginBottom: '16px', fontSize: '15px' }}>
              Frontend Developer y Gerente TI en Empresoft Perú. Egresado de Ingeniería de Software con IA (SENATI)
              y estudiante de Ingeniería de Software en la UTP, con experiencia en React, Next.js y TypeScript.
            </p>
            <p style={{ color: '#5a6272', lineHeight: 1.8, marginBottom: '32px', fontSize: '15px' }}>
              Lideré un equipo de 8 o más practicantes de frontend y dirigí el desarrollo visual de plataformas web
              y ERPs, entre ellas Barbivo Food, una plataforma de delivery que hoy funciona en producción en Chancay.
            </p>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {tags.map(({ icon: Icon, label }) => (
                <span key={label} className="tag tag-accent" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <Icon size={14} />
                  {label}
                </span>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            {stats.map((s, i) => (
              <div key={i} style={{ background: '#f8f9fb', border: '1px solid #e8eaed', borderRadius: '12px', padding: '28px 24px' }}>
                <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '36px', color: '#2563eb', lineHeight: 1, marginBottom: '8px' }}>{s.value}</div>
                <div style={{ fontSize: '13px', color: '#5a6272', lineHeight: 1.4 }}>{s.label}</div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}