import React from 'react';

// Import client logos (add actual image files inside /images/clients folder)
import divine from '../images/clients/divine.png';
import kolaDaisi from '../images/clients/kola-daisi.png';
import buka from '../images/clients/buka.png';
import newDay from '../images/clients/new-day.png';
import mm3 from '../images/clients/mm3.png';
import camera from '../images/clients/camera.png';

const clientImageStyle = {
  height: '8rem',
  width: 'auto',
  mixBlendMode: 'multiply',
};

const clients = [
  { name: "Divine Heritage Prime Store", logo: divine },
  { name: "Kola Daisi University", logo: kolaDaisi },
  { name: "Buka Junction", logo: buka },
  { name: "New Day Hospital HMS", logo: newDay },
  { name: "MM3 Store", logo: mm3 },
  { name: "Camera Installations", logo: camera },
];

const Clients = () => {
  return (
    <div className="mt-8 bg-gray-100">
      <section data-aos="fade-up">
        <div className="my-4 py-4">
          <h2 className="my-2 text-center text-3xl text-blue-900 uppercase font-bold">
            Our Clients
          </h2>
          <div className="flex justify-center">
            <div className="w-24 border-b-4 border-blue-900"></div>
          </div>
          <h2 className="mt-4 mx-12 text-center text-xl lg:text-2xl font-semibold text-blue-900">
            Some of the amazing organizations we’ve worked with.
          </h2>
        </div>

        {/* Clients grid */}
        <div className="p-10" data-aos="fade-in" data-aos-delay="600">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-center">
            {clients.map((client, index) => (
              <div
                key={index}
                style={clientImageStyle}
                className="overflow-hidden flex justify-center items-center transition-all ease-in-out opacity-60 hover:opacity-100"
              >
                <img src={client.logo} alt={client.name} title={client.name} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Clients;
