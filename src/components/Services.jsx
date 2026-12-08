import Title from './Title'
import ServiceCard from './ServiceCard'
import { servicesData } from '../data/voyagerData'
import { useReveal } from '../hooks/useReveal'

function Services() {
  const [ref, visible] = useReveal()

  return (
    <section
      id="services"
      className="py-20 sm:py-28 px-5 sm:px-10 lg:px-16 max-w-7xl mx-auto"
    >
      <Title
        eyebrow="What we build"
        title="How can we help?"
        desc="From initial scope to years after launch, we design and engineer business-critical software around the way your team works."
      />

      <div
        ref={ref}
        className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {servicesData.map((service, index) => (
          <ServiceCard
            key={service.title}
            service={service}
            visible={visible}
            index={index}
          />
        ))}
      </div>
    </section>
  )
}

export default Services
