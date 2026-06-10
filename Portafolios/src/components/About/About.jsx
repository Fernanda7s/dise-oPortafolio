import './About.css'
import miFotoImg from '../../assets/mifoto.jpg';

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <div className="section-label">Sobre mí</div>
        <h2 className="section-title">Conóceme un poco más</h2>

        <div className="about-card">
       <img 
          src={miFotoImg} 
          alt="Mi avatar de programación" 
          className="avatar-img" 
        />
          <div className="about-text">
            <p>
              ¡Hola! Soy Fernanda, una estudiante apasionada de Desarrollo de
              Software con un amor profundo por la tecnología y la creación de.
            </p>
            <p>
              Mi viaje en el mundo de la programación comenzó hace 3 años, y
              desde entonces no he parado de aprender y crecer. Me encanta
              transformar ideas complejas en soluciones elegantes y funcionales.
            </p>
            <p>
              Actualmente me especializo en desarrollo frontend con React, pero
              también tengo experiencia en backend y bases de datos. Creo
              firmemente en el aprendizaje continuo y en compartir conocimiento
              con la comunidad.
            </p>
          </div>
         
        </div>
      </div>
    </section>
  )
}
