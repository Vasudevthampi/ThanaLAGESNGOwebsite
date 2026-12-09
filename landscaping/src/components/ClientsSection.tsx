import React from 'react';

const clients = [
  'Santhigiri Asramam',
  'UST Global',
  'Hamnet Builders',
  'Marabsalious College',
  'International Stadium, Karyavattam',
  'Rajadhani College, Nagarur',
  'KIMSAT Hospital, Kadakkal',
  'Thrissur Municipality',
  'Thenmala Eco Tourism',
  'KINFRA Park, Kazhakoottam',
];

export const ClientsSection: React.FC = () => (
  <section
    id="clients"
    aria-labelledby="clients-heading"
    className="overflow-hidden border-y border-stone-200/80 bg-white py-10 dark:border-stone-800 dark:bg-[#151715] sm:py-12"
  >
    <div className="mx-auto mb-6 max-w-7xl px-4 text-center sm:px-6 lg:px-8">
      <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-emerald-800 dark:text-emerald-400">
        Past projects &amp; collaborators
      </p>
      <h2
        id="clients-heading"
        className="font-serif text-xl font-bold text-[#142318] dark:text-stone-100 sm:text-2xl"
      >
        Places and organisations connected to our work
      </h2>
    </div>

    <div className="clients-marquee" aria-label="Our clients">
      <div className="clients-marquee-track">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="clients-marquee-group"
            aria-hidden={copy === 1}
          >
            {clients.map((client) => (
              <span
                key={client}
                className="client-name whitespace-nowrap"
              >
                {client}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  </section>
);
