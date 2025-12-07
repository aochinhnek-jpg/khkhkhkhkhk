import TeamMemberCard from './TeamMemberCard';

const teamMembers = [
  { name: 'Thành Viên 1', role: 'Trưởng nhóm', link: '#' },
  { name: 'Thành Viên 2', role: 'Phó nhóm', link: '#' },
  { name: 'Thành Viên 3', role: 'Thành viên', link: '#' },
  { name: 'Thành Viên 4', role: 'Thành viên', link: '#' },
  { name: 'Thành Viên 5', role: 'Thành viên', link: '#' },
  { name: 'Thành Viên 6', role: 'Thành viên', link: '#' },
];

const TeamSection = () => {
  return (
    <section className="py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
          🎄 Đội Ngũ Của Chúng Tôi 🎄
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Gặp gỡ những thành viên tài năng đang cùng nhau xây dựng những điều tuyệt vời
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4">
        {teamMembers.map((member, index) => (
          <div 
            key={index} 
            className="opacity-0 animate-fade-in"
            style={{ animationDelay: `${index * 0.15}s`, animationFillMode: 'forwards' }}
          >
            <TeamMemberCard
              name={member.name}
              role={member.role}
              index={index}
              link={member.link}
            />
          </div>
        ))}
      </div>

      {/* Bottom decoration */}
      <div className="mt-16 text-center">
        <div className="inline-flex items-center gap-3 text-3xl">
          <span className="animate-bounce-subtle" style={{ animationDelay: '0s' }}>🎅</span>
          <span className="animate-bounce-subtle" style={{ animationDelay: '0.2s' }}>🦌</span>
          <span className="animate-bounce-subtle" style={{ animationDelay: '0.4s' }}>🎁</span>
          <span className="animate-bounce-subtle" style={{ animationDelay: '0.6s' }}>🎄</span>
          <span className="animate-bounce-subtle" style={{ animationDelay: '0.8s' }}>⛄</span>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
