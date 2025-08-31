import './CertificationBadges.css'

const CertificationBadges = () => {
  const certifications = [
    {
      id: 1,
      src: '/images/cert-1-56586a.png',
      alt: 'UMF Certification'
    },
    {
      id: 2,
      src: '/images/cert-2-56586a.png',
      alt: 'Organic Certification'
    },
    {
      id: 3,
      src: '/images/cert-3-56586a.png',
      alt: 'Quality Assurance'
    },
    {
      id: 4,
      src: '/images/cert-4-56586a.png',
      alt: 'New Zealand Made'
    },
    {
      id: 5,
      src: '/images/cert-5-56586a.png',
      alt: 'Premium Quality'
    },
    {
      id: 6,
      src: '/images/cert-6-56586a.png',
      alt: 'Trusted Brand'
    }
  ]

  return (
    <div className="certifications">
      {certifications.map((cert) => (
        <img 
          key={cert.id}
          src={cert.src} 
          alt={cert.alt}
        />
      ))}
    </div>
  )
}

export default CertificationBadges
