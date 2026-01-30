'use client';

import ElephantSVG from '@/components/ElephantSVG';

// Fun facts data
const funFacts = [
  {
    icon: '🧠',
    title: 'Super Memory',
    fact: 'Elephants can remember things for up to 50 years! They never forget their friends or important places.',
    color: 'from-purple-400 to-pink-400',
  },
  {
    icon: '❤️',
    title: 'Family Love',
    fact: 'Elephant families are led by a wise grandmother called the matriarch. She protects the whole herd!',
    color: 'from-rose-400 to-red-400',
  },
  {
    icon: '📞',
    title: 'Secret Talks',
    fact: 'Elephants can "talk" using sounds so low that humans can\'t hear them. They can communicate from miles away!',
    color: 'from-cyan-400 to-blue-400',
  },
  {
    icon: '👃',
    title: 'Amazing Trunks',
    fact: 'An elephant\'s trunk has over 40,000 muscles! They use it to breathe, smell, grab food, and even hug!',
    color: 'from-emerald-400 to-teal-400',
  },
  {
    icon: '🦷',
    title: 'Big Teeth',
    fact: 'Elephant tusks are actually giant teeth! They use them for digging, moving things, and protecting themselves.',
    color: 'from-amber-400 to-orange-400',
  },
  {
    icon: '🏊',
    title: 'Great Swimmers',
    fact: 'Elephants love water! They can swim for up to 6 hours and use their trunk as a snorkel!',
    color: 'from-sky-400 to-indigo-400',
  },
  {
    icon: '🎂',
    title: 'Long Lives',
    fact: 'Elephants can live up to 70 years - almost as long as humans! Baby elephants stay with mom for 10+ years.',
    color: 'from-fuchsia-400 to-purple-400',
  },
  {
    icon: '🌍',
    title: 'Earth Helpers',
    fact: 'Elephants plant trees! When they eat fruit and travel, they spread seeds that grow into new forests.',
    color: 'from-lime-400 to-green-400',
  },
];

// Species data
const species = [
  {
    name: 'African Bush Elephant',
    scientific: 'Loxodonta africana',
    image: '🐘',
    description: 'The largest land animal on Earth! They live in savannas and grasslands of Africa.',
    facts: ['Can weigh up to 14,000 pounds', 'Has the biggest ears of all elephants', 'Both males and females have tusks'],
    color: 'from-amber-100 to-orange-100',
    borderColor: 'border-amber-300',
  },
  {
    name: 'African Forest Elephant',
    scientific: 'Loxodonta cyclotis',
    image: '🌳',
    description: 'The shy forest dweller! They live in the rainforests of Central Africa.',
    facts: ['Smaller and rounder than bush elephants', 'Has straighter tusks that point down', 'Helps forests grow by spreading seeds'],
    color: 'from-emerald-100 to-green-100',
    borderColor: 'border-emerald-300',
  },
  {
    name: 'Asian Elephant',
    scientific: 'Elephas maximus',
    image: '🏔️',
    description: 'The gentle giant of Asia! Found in forests and grasslands from India to Southeast Asia.',
    facts: ['Has smaller ears shaped like India!', 'Only males usually have tusks', 'Can be trained and has worked with humans for centuries'],
    color: 'from-sky-100 to-blue-100',
    borderColor: 'border-sky-300',
  },
];

// Conservation tips for kids
const conservationTips = [
  { icon: '📚', tip: 'Learn and share elephant facts with friends and family!' },
  { icon: '🎨', tip: 'Draw elephants and make art to spread awareness!' },
  { icon: '🌱', tip: 'Plant trees - elephants need forests to live!' },
  { icon: '♻️', tip: 'Reduce, reuse, recycle to protect their habitat!' },
  { icon: '🎁', tip: 'Ask for elephant adoption gifts instead of toys!' },
  { icon: '📢', tip: 'Speak up! Tell others why elephants matter!' },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <span className="text-3xl">🐘</span>
              <span className="font-display text-xl font-bold text-elephant-800">Elephant World</span>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <a href="#facts" className="text-elephant-600 hover:text-jungle-600 font-medium transition-colors">Fun Facts</a>
              <a href="#species" className="text-elephant-600 hover:text-jungle-600 font-medium transition-colors">Species</a>
              <a href="#conservation" className="text-elephant-600 hover:text-jungle-600 font-medium transition-colors">Help Elephants</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="gradient-bg min-h-screen flex items-center justify-center pt-16 relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 text-6xl opacity-20 float-animation">🌿</div>
          <div className="absolute top-40 right-20 text-5xl opacity-20 float-animation" style={{ animationDelay: '1s' }}>🌴</div>
          <div className="absolute bottom-32 left-20 text-4xl opacity-20 float-animation" style={{ animationDelay: '2s' }}>🦋</div>
          <div className="absolute bottom-40 right-32 text-5xl opacity-20 float-animation" style={{ animationDelay: '0.5s' }}>🌺</div>
          <div className="absolute top-60 left-1/4 text-3xl opacity-15 float-animation" style={{ animationDelay: '1.5s' }}>⭐</div>
          <div className="absolute top-32 right-1/3 text-4xl opacity-15 float-animation" style={{ animationDelay: '2.5s' }}>🌙</div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            {/* Animated Elephant */}
            <div className="flex justify-center mb-8">
              <div className="float-animation">
                <ElephantSVG size={350} />
              </div>
            </div>

            {/* Hero Text */}
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold text-elephant-800 mb-6">
              Welcome to{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-jungle-500 via-sky-500 to-purple-500">
                Elephant World
              </span>
              ! 🌍
            </h1>
            <p className="text-xl sm:text-2xl text-elephant-600 max-w-3xl mx-auto mb-8 leading-relaxed">
              Discover the amazing world of elephants - the gentle giants with incredible memories,
              loving families, and super cool abilities!
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#facts"
                className="btn-fun inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-jungle-400 to-jungle-500 text-white font-bold text-lg rounded-full shadow-lg shadow-jungle-200 hover:shadow-xl"
              >
                <span>Explore Fun Facts</span>
                <span className="text-2xl">✨</span>
              </a>
              <a
                href="#species"
                className="btn-fun inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-sky-400 to-sky-500 text-white font-bold text-lg rounded-full shadow-lg shadow-sky-200 hover:shadow-xl"
              >
                <span>Meet the Species</span>
                <span className="text-2xl">🐘</span>
              </a>
            </div>

            {/* Scroll indicator */}
            <div className="mt-16 animate-bounce">
              <span className="text-4xl">👇</span>
              <p className="text-elephant-400 text-sm mt-2">Scroll to explore</p>
            </div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-20">
            <path
              d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
              fill="white"
            />
          </svg>
        </div>
      </section>

      {/* Fun Facts Section */}
      <section id="facts" className="py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-elephant-800 mb-4">
              Amazing Elephant Facts! 🎉
            </h2>
            <p className="text-xl text-elephant-500 max-w-2xl mx-auto">
              Get ready to be amazed by these incredible facts about our big-eared friends!
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {funFacts.map((fact, index) => (
              <div
                key={index}
                className="card-hover group bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 border-2 border-gray-100 hover:border-jungle-200"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${fact.color} flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                  {fact.icon}
                </div>
                <h3 className="font-display text-xl font-bold text-elephant-800 mb-2">{fact.title}</h3>
                <p className="text-elephant-600 leading-relaxed">{fact.fact}</p>
              </div>
            ))}
          </div>

          {/* Did you know callout */}
          <div className="mt-16 bg-gradient-to-r from-purple-100 via-pink-100 to-orange-100 rounded-3xl p-8 border-2 border-purple-200">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="text-7xl bounce-icon">💡</div>
              <div>
                <h3 className="font-display text-2xl font-bold text-purple-800 mb-2">Did You Know?</h3>
                <p className="text-lg text-purple-700">
                  An elephant&apos;s brain weighs about 11 pounds - that&apos;s the biggest brain of any land animal!
                  No wonder they&apos;re so smart and have such amazing memories!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Species Section */}
      <section id="species" className="py-20 bg-gradient-to-b from-jungle-50 to-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-elephant-800 mb-4">
              Meet the Elephant Family! 👪
            </h2>
            <p className="text-xl text-elephant-500 max-w-2xl mx-auto">
              There are three amazing species of elephants in our world. Let&apos;s meet them all!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {species.map((elephant, index) => (
              <div
                key={index}
                className={`card-hover bg-gradient-to-br ${elephant.color} rounded-3xl overflow-hidden border-2 ${elephant.borderColor} shadow-lg`}
              >
                {/* Species image placeholder */}
                <div className="h-48 flex items-center justify-center text-8xl bg-gradient-to-br from-white/50 to-transparent">
                  {elephant.image}
                </div>

                <div className="p-6">
                  <h3 className="font-display text-2xl font-bold text-elephant-800 mb-1">{elephant.name}</h3>
                  <p className="text-sm text-elephant-500 italic mb-4">{elephant.scientific}</p>
                  <p className="text-elephant-700 mb-4">{elephant.description}</p>

                  <div className="space-y-2">
                    <h4 className="font-bold text-elephant-700 text-sm uppercase tracking-wide">Cool Facts:</h4>
                    <ul className="space-y-2">
                      {elephant.facts.map((fact, factIndex) => (
                        <li key={factIndex} className="flex items-start gap-2 text-elephant-600">
                          <span className="text-jungle-500 mt-1">✓</span>
                          <span>{fact}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Comparison callout */}
          <div className="mt-16 text-center">
            <div className="inline-block bg-white rounded-2xl p-8 shadow-lg border-2 border-jungle-200">
              <h3 className="font-display text-2xl font-bold text-elephant-800 mb-4">Size Comparison! 📏</h3>
              <div className="flex flex-wrap justify-center items-end gap-8">
                <div className="text-center">
                  <div className="text-6xl mb-2">🧍</div>
                  <div className="text-sm text-elephant-600">Human<br />5-6 ft</div>
                </div>
                <div className="text-center">
                  <div className="text-7xl mb-2">🐘</div>
                  <div className="text-sm text-elephant-600">Asian<br />9 ft</div>
                </div>
                <div className="text-center">
                  <div className="text-8xl mb-2">🐘</div>
                  <div className="text-sm text-elephant-600">African Bush<br />13 ft</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Conservation Section */}
      <section id="conservation" className="py-20 bg-gradient-to-b from-white to-sunset-50 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-rose-100 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-orange-100 rounded-full blur-3xl opacity-50"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-elephant-800 mb-4">
              Help Save the Elephants! 🦸
            </h2>
            <p className="text-xl text-elephant-500 max-w-2xl mx-auto">
              Elephants need our help! Here&apos;s why they matter and how YOU can be an elephant hero!
            </p>
          </div>

          {/* Why elephants matter */}
          <div className="bg-white rounded-3xl p-8 shadow-xl border-2 border-rose-200 mb-12">
            <h3 className="font-display text-2xl font-bold text-rose-700 mb-6 text-center">
              Why Do Elephants Matter? 🌟
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4">
                <div className="text-5xl mb-3">🌳</div>
                <h4 className="font-bold text-elephant-800 mb-2">Forest Gardeners</h4>
                <p className="text-elephant-600">Elephants spread seeds and help forests grow, keeping our planet healthy!</p>
              </div>
              <div className="text-center p-4">
                <div className="text-5xl mb-3">💧</div>
                <h4 className="font-bold text-elephant-800 mb-2">Water Finders</h4>
                <p className="text-elephant-600">They dig water holes that other animals use during dry seasons!</p>
              </div>
              <div className="text-center p-4">
                <div className="text-5xl mb-3">🦁</div>
                <h4 className="font-bold text-elephant-800 mb-2">Ecosystem Helpers</h4>
                <p className="text-elephant-600">Many other animals depend on elephants to survive!</p>
              </div>
            </div>
          </div>

          {/* Status alert */}
          <div className="bg-gradient-to-r from-amber-100 to-orange-100 rounded-2xl p-6 border-2 border-amber-300 mb-12">
            <div className="flex flex-col md:flex-row items-center gap-4">
              <div className="text-5xl">⚠️</div>
              <div>
                <h4 className="font-display text-xl font-bold text-amber-800 mb-1">Elephants Need Our Help!</h4>
                <p className="text-amber-700">
                  There are only about 400,000 African elephants and 40,000 Asian elephants left in the wild.
                  That&apos;s fewer elephants than there are people in many cities!
                </p>
              </div>
            </div>
          </div>

          {/* How kids can help */}
          <div className="text-center mb-8">
            <h3 className="font-display text-2xl font-bold text-elephant-800 mb-2">
              How YOU Can Help! 💪
            </h3>
            <p className="text-elephant-500">Even kids can make a big difference for elephants!</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {conservationTips.map((item, index) => (
              <div
                key={index}
                className="card-hover flex items-center gap-4 bg-white rounded-xl p-4 border-2 border-gray-100 hover:border-jungle-200"
              >
                <div className="text-4xl flex-shrink-0">{item.icon}</div>
                <p className="text-elephant-700 font-medium">{item.tip}</p>
              </div>
            ))}
          </div>

          {/* Call to action */}
          <div className="mt-12 text-center">
            <div className="inline-block bg-gradient-to-r from-jungle-500 to-emerald-500 rounded-2xl p-8 text-white shadow-xl">
              <h3 className="font-display text-2xl font-bold mb-4">Become an Elephant Champion! 🏆</h3>
              <p className="text-lg mb-6 text-jungle-50">
                Share what you learned today with your friends and family.
                The more people who care about elephants, the better!
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href="https://www.worldwildlife.org/species/elephant"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-fun inline-flex items-center gap-2 px-6 py-3 bg-white text-jungle-700 font-bold rounded-full hover:bg-jungle-50"
                >
                  <span>Learn More at WWF</span>
                  <span>🌐</span>
                </a>
                <a
                  href="https://www.savetheelephants.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-fun inline-flex items-center gap-2 px-6 py-3 bg-white text-jungle-700 font-bold rounded-full hover:bg-jungle-50"
                >
                  <span>Save the Elephants</span>
                  <span>🐘</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fun Quiz Teaser */}
      <section className="py-16 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <div className="text-6xl mb-4">🎯</div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
            Test Your Elephant Knowledge!
          </h2>
          <p className="text-xl text-white/90 mb-6">
            Think you know everything about elephants now? Here&apos;s a quick question!
          </p>
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 mb-6">
            <p className="text-xl font-bold mb-4">
              🤔 How many muscles are in an elephant&apos;s trunk?
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <span className="px-6 py-2 bg-white/30 rounded-full cursor-pointer hover:bg-white/40 transition-colors">100</span>
              <span className="px-6 py-2 bg-white/30 rounded-full cursor-pointer hover:bg-white/40 transition-colors">1,000</span>
              <span className="px-6 py-2 bg-jungle-400 rounded-full font-bold">40,000 ✓</span>
              <span className="px-6 py-2 bg-white/30 rounded-full cursor-pointer hover:bg-white/40 transition-colors">100,000</span>
            </div>
          </div>
          <p className="text-white/80">That&apos;s right! An elephant&apos;s trunk has over 40,000 muscles! 💪</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-elephant-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-4xl">🐘</span>
                <span className="font-display text-2xl font-bold">Elephant World</span>
              </div>
              <p className="text-elephant-300">
                An educational website for kids who love elephants and want to learn how to protect them!
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-display text-lg font-bold mb-4">Explore</h4>
              <ul className="space-y-2 text-elephant-300">
                <li><a href="#facts" className="hover:text-white transition-colors">Fun Facts</a></li>
                <li><a href="#species" className="hover:text-white transition-colors">Meet the Species</a></li>
                <li><a href="#conservation" className="hover:text-white transition-colors">Help Elephants</a></li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="font-display text-lg font-bold mb-4">Learn More</h4>
              <ul className="space-y-2 text-elephant-300">
                <li>
                  <a
                    href="https://www.worldwildlife.org/species/elephant"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    World Wildlife Fund 🌐
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.savetheelephants.org/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Save the Elephants 🐘
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.nationalgeographic.com/animals/mammals/facts/african-elephant"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    National Geographic 📚
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-elephant-700 text-center">
            <p className="text-elephant-400 text-sm">
              Made with ❤️ for elephant lovers everywhere
            </p>
            <p className="text-elephant-500 text-xs mt-2">
              © 2024 Elephant World. Educational content for kids.
            </p>
            <p className="text-elephant-500 text-xs mt-2">
              All facts verified from scientific sources including WWF, National Geographic, and Save the Elephants.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
