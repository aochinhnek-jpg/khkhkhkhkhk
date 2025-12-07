const HeroSection = () => {
  return (
    <section className="relative text-center py-16 md:py-24">
      {/* Decorative elements */}
      <div className="absolute top-0 left-1/4 text-6xl opacity-20 animate-float">🎄</div>
      <div className="absolute top-10 right-1/4 text-5xl opacity-20 animate-float" style={{ animationDelay: '1s' }}>⭐</div>
      
      <div className="relative z-10">
        {/* Christmas greeting */}
        <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-christmas-red/20 border border-christmas-red/30">
          <span className="text-lg">🎅</span>
          <span className="text-christmas-snow text-sm font-medium">Merry Christmas 2024</span>
          <span className="text-lg">🎄</span>
        </div>

        {/* Main title */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold mb-6">
          <span className="text-foreground">Anh Em</span>
          <br />
          <span className="text-gradient">Muối Tây Ninh</span>
        </h1>

        {/* Description */}
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground leading-relaxed mb-8 px-4">
          Chúng tôi là một tập thể gồm những thành viên trẻ năng động và sáng tạo, 
          cùng chung mục tiêu xây dựng và phát triển các dự án chất lượng. 
          Mỗi thành viên đảm nhận một vai trò khác nhau nhưng luôn phối hợp chặt chẽ 
          để mang lại hiệu quả tốt nhất.
        </p>

        {/* Decorative divider */}
        <div className="flex items-center justify-center gap-4 text-2xl">
          <span>❄️</span>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-christmas-gold to-transparent" />
          <span>🎁</span>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-christmas-gold to-transparent" />
          <span>❄️</span>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
