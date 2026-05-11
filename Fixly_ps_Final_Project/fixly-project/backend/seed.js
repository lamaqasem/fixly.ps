const bcrypt = require('bcryptjs');
const { sequelize, User, Technician, Service, Booking, Review } = require('./models');

const seed = async () => {
  await sequelize.sync({ force: true });

  const adminUser = await User.create({
    fullName: 'Admin Fixly',
    email: 'admin@fixly.ps',
    passwordHash: bcrypt.hashSync('Admin123!', 10),
    phone: '+970599000000',
    address: 'Ramallah, Palestine',
    role: 'admin',
  });

  const customer = await User.create({
    fullName: 'John Doe',
    email: 'john.doe@fixly.ps',
    passwordHash: bcrypt.hashSync('Password1', 10),
    phone: '+970599123456',
    address: 'Ramallah City Center',
    role: 'customer',
  });

  const techs = await Promise.all([
    Technician.create({
      name: 'Ahmed Khalil',
      specialty: 'Electrical',
      rating: 4.8,
      reviewsCount: 124,
      pricePerHour: 50,
      location: 'Ramallah',
      experience: '10+ years',
      available: true,
      bio: 'Licensed electrician with experience in residential and commercial repairs.',
      languages: 'Arabic, English',
    }),
    Technician.create({
      name: 'Sara Mansour',
      specialty: 'Plumbing',
      rating: 4.9,
      reviewsCount: 89,
      pricePerHour: 45,
      location: 'Ramallah',
      experience: '7 years',
      available: true,
      bio: 'Expert plumber specializing in leak detection and installations.',
      languages: 'Arabic',
    }),
    Technician.create({
      name: 'Omar Farhat',
      specialty: 'AC Repair',
      rating: 4.7,
      reviewsCount: 156,
      pricePerHour: 60,
      location: 'Ramallah',
      experience: '12 years',
      available: false,
      bio: 'HVAC specialist for repairs and maintenance of AC systems.',
      languages: 'Arabic, English',
    }),
  ]);

  await Promise.all([
    Service.create({ technicianId: techs[0].id, name: 'General Electrical Repair', description: 'Repair electrical wiring and outlets.', price: 50 }),
    Service.create({ technicianId: techs[0].id, name: 'Lighting Installation', description: 'Install indoor and outdoor lighting.', price: 40 }),
    Service.create({ technicianId: techs[1].id, name: 'Leak Detection', description: 'Detect and repair plumbing leaks.', price: 55 }),
    Service.create({ technicianId: techs[1].id, name: 'Water Heater Service', description: 'Inspect and service home water heaters.', price: 50 }),
    Service.create({ technicianId: techs[2].id, name: 'AC Cleaning', description: 'Clean filters and tune the unit.', price: 60 }),
    Service.create({ technicianId: techs[2].id, name: 'Refrigerant Refill', description: 'Refill AC refrigerant safely.', price: 70 }),
  ]);

  const booking = await Booking.create({
    userId: customer.id,
    technicianId: techs[0].id,
    serviceId: 1,
    date: '2026-05-12',
    time: '10:00 AM',
    status: 'confirmed',
    description: 'Fix kitchen outlet and inspect the circuit.',
    totalPrice: 50,
  });

  await Review.create({
    bookingId: booking.id,
    userId: customer.id,
    technicianId: techs[0].id,
    rating: 5,
    comment: 'Ahmed arrived on time and solved the issue quickly.',
  });

  console.log('Seed data created successfully.');
  process.exit(0);
};

seed().catch(error => {
  console.error('Seed failed:', error);
  process.exit(1);
});
