import { ExternalLink } from 'lucide-react';

interface TeamMemberCardProps {
  name: string;
  role: string;
  index: number;
  link?: string;
}

const avatarColors = [
  'from-christmas-red to-christmas-gold',
  'from-christmas-green to-christmas-gold',
  'from-christmas-gold to-christmas-red',
  'from-christmas-red to-christmas-green',
  'from-christmas-green to-christmas-red',
  'from-christmas-gold to-christmas-green',
];

const TeamMemberCard = ({ name, role, index, link = '#' }: TeamMemberCardProps) => {
  const colorClass = avatarColors[index % avatarColors.length];
  
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="group block"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="card-hover bg-card border border-border rounded-2xl p-6 text-center relative overflow-hidden">
        {/* Decorative corner ornaments */}
        <div className="absolute top-3 left-3 text-xl opacity-60 group-hover:opacity-100 transition-opacity">🎄</div>
        <div className="absolute top-3 right-3 text-xl opacity-60 group-hover:opacity-100 transition-opacity">⭐</div>
        
        {/* Avatar */}
        <div className="relative mx-auto mb-4 w-24 h-24">
          <div className={`w-full h-full rounded-full bg-gradient-to-br ${colorClass} flex items-center justify-center text-3xl font-display font-bold text-background shadow-lg`}>
            {name.charAt(0)}
          </div>
          <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-christmas-snow rounded-full flex items-center justify-center text-sm shadow-md">
            🎁
          </div>
        </div>

        {/* Info */}
        <h3 className="text-xl font-display font-semibold text-foreground mb-1 group-hover:text-christmas-gold transition-colors">
          {name}
        </h3>
        <p className="text-muted-foreground text-sm mb-4">{role}</p>

        {/* Link indicator */}
        <div className="flex items-center justify-center gap-2 text-christmas-gold opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="text-sm font-medium">Xem thông tin</span>
          <ExternalLink className="w-4 h-4" />
        </div>

        {/* Bottom decoration */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-christmas-red via-christmas-gold to-christmas-green opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
    </a>
  );
};

export default TeamMemberCard;
