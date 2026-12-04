/* Tranh vẽ món ăn (SVG tự vẽ, kiểu sách tranh phẳng) – góc Ẩm thực Việt, 04-12-2026.
   Mỗi món vẽ trong khung 120 × 90. Màu nền, viền bát, quầy lấy từ biến --ttv-* của bộ mẫu;
   màu thức ăn (nước dùng, rau, thịt…) là màu chức năng riêng của trang.
   Dùng: VNE_VE.the(id, nhan) → <svg> đầy đủ (thẻ món); VNE_VE.mon[id] → nhóm hình để ghép (banner).
   Không vẽ Trâu Con ở đây (chỉ dùng ảnh chính thức). */
(function(){
  var VIEN='#6B3E1F';                       // nét viền nâu kiểu sách tranh
  var st=' stroke="'+VIEN+'" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"';
  function P(d,f,x){return '<path d="'+d+'" fill="'+f+'"'+(x===undefined?st:x)+'/>'}
  function E(cx,cy,rx,ry,f,x){return '<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'"'+(x===undefined?st:x)+'/>'}
  function C(cx,cy,r,f,x){return '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="'+f+'"'+(x===undefined?st:x)+'/>'}
  function L(d,c,w){return '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+(w||2)+'" stroke-linecap="round" stroke-linejoin="round"/>'}
  var KHONG='';                               // không viền
  var NO=' stroke="none"';
  var BONG=E(60,84,46,4.5,'rgba(0,0,0,.10)',NO);
  var XANH_BAT='style="fill:var(--ttv-chu,#003060)"';

  /* bát sứ trắng viền xanh, miệng ở y=42; "trong" là thứ nằm trong lòng bát */
  function bat(nuoc,trong){
    return BONG
      +P('M12 42 Q14 80 60 80 Q106 80 108 42 Z','#FFFFFF')
      +'<path d="M16 56 Q60 70 104 56 L102 62 Q60 76 18 62 Z" '+XANH_BAT+'/>'
      +P('M46 79 L74 79 L72 84 L48 84 Z','#FFFFFF')
      +E(60,42,48,13,'#FFFFFF')
      +E(60,43,43,10,nuoc,NO)
      +(trong||'');
  }
  /* đĩa trắng */
  function dia(trong){return BONG+E(60,64,55,19,'#FFFFFF')+E(60,63,45,14,'#F6F1E7',NO)+(trong||'')}
  function laRau(x,y,s,r,c){ // một lá rau thơm
    return '<g transform="translate('+x+' '+y+') rotate('+(r||0)+') scale('+(s||1)+')">'+P('M0 0 Q6 -7 13 0 Q6 7 0 0 Z',c||'#4E8A2E',' stroke="#2F5A1A" stroke-width=".8"')+L('M1 0 L11 0','#2F5A1A',.6)+'</g>';
  }
  function hanhLa(x,y){return C(x,y,1.7,'none',' stroke="#5E9E2E" stroke-width="1.1"')}
  function chanh(x,y,r){ // miếng chanh
    return '<g transform="translate('+x+' '+y+') rotate('+(r||0)+')">'+P('M-8 0 A8 8 0 0 1 8 0 Z','#9BCB4A')+P('M-6 0 A6 6 0 0 1 6 0 Z','#D8EE9A',NO)+L('M0 0 L0 -6 M0 0 L-4.5 -4 M0 0 L4.5 -4','#9BCB4A',.8)+'</g>';
  }
  function dua(x1,y1,x2,y2){return L('M'+x1+' '+y1+' L'+x2+' '+y2,VIEN,3.4)+L('M'+x1+' '+y1+' L'+x2+' '+y2,'#C98E4E',2)}
  function khoi(x){return L('M'+x+' 22 q-4 -5 0 -10 t0 -10','rgba(255,255,255,.9)',2)}
  function soi(y,c,w){ // sợi bún / phở lượn sóng
    return L('M24 '+y+' q5 -3 10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0',c||'#FFFDF4',w||2);
  }

  var M={};
  M['pho-bo']=bat('#EBC27A',
      soi(44,'#FFFBEA',2.4)+soi(48,'#FFFBEA',2.4)
      +E(46,40,8,3.6,'#B3664B',' stroke="#7A3A26" stroke-width=".8" transform="rotate(-12 46 40)"')
      +E(62,38,8,3.6,'#C27359',' stroke="#7A3A26" stroke-width=".8" transform="rotate(8 62 38)"')
      +E(74,45,7,3.2,'#B3664B',' stroke="#7A3A26" stroke-width=".8" transform="rotate(-6 74 45)"')
      +hanhLa(40,46)+hanhLa(55,46)+hanhLa(68,41)+hanhLa(82,42)+hanhLa(52,36)
      +laRau(26,40,.9,-20)+chanh(94,36,20))
    +dua(98,6,58,40)+dua(104,9,64,42)+khoi(44)+khoi(70);
  M['bun-bo-hue']=bat('#D9572B',
      soi(43,'#FFF5EC',3)+soi(48,'#FFF5EC',3)
      +E(48,39,8,3.6,'#8E4A33',' stroke="#5A2A1A" stroke-width=".8" transform="rotate(-10 48 39)"')
      +E(66,39,8,3.6,'#9A5640',' stroke="#5A2A1A" stroke-width=".8" transform="rotate(10 66 39)"')
      +C(38,44,1.6,'#9E1E10',NO)+C(58,47,1.4,'#9E1E10',NO)+C(78,46,1.8,'#9E1E10',NO)+C(84,40,1.3,'#9E1E10',NO)
      +C(30,42,2.2,'#E7EBC6',' stroke="#9DB57A" stroke-width=".8"')+C(76,36,2.2,'#E7EBC6',' stroke="#9DB57A" stroke-width=".8"')
      +laRau(80,46,.9,10)+chanh(28,36,-25))
    +dua(98,6,58,40)+dua(104,9,64,42)+khoi(50)+khoi(72);
  M['canh-chua']=bat('#EE9B5E',
      P('M34 38 l7 -2 l-1 7 Z','#F2C230',' stroke="#B88A16" stroke-width=".8"')+P('M70 46 l7 -3 l0 7 Z','#F2C230',' stroke="#B88A16" stroke-width=".8"')
      +P('M48 46 A6 6 0 0 1 60 46 Z','#D93A2B',' stroke="#9E2418" stroke-width=".8"')+P('M76 38 A6 6 0 0 1 88 38 Z','#D93A2B',' stroke="#9E2418" stroke-width=".8"')
      +'<rect x="52" y="35" width="13" height="7" rx="3" fill="#F6E7CC" stroke="#B89A72" stroke-width=".8"/>'
      +'<rect x="30" y="44" width="12" height="6" rx="3" fill="#F6E7CC" stroke="#B89A72" stroke-width=".8"/>'
      +C(66,47,3,'#8DC04A',' stroke="#4E7A22" stroke-width=".8"')+C(66,47,1,'#E7F2C8',NO)
      +C(44,37,2.6,'#8DC04A',' stroke="#4E7A22" stroke-width=".8"')+C(44,37,.9,'#E7F2C8',NO)
      +laRau(82,44,.8,-10,'#3E7A2A')+laRau(22,42,.8,20,'#3E7A2A')
      +C(58,40,.9,'#F7E3A6',NO)+C(40,42,.9,'#F7E3A6',NO)+C(72,41,.9,'#F7E3A6',NO))
    +khoi(46)+khoi(74);
  M['mi-quang']=bat('#E8B33C',
      L('M26 44 q8 -6 16 0 t16 0 t16 0 t16 0','#F7D774',4.2)+L('M30 39 q8 -5 16 0 t16 0 t16 0','#F7D774',4.2)
      +'<rect x="44" y="34" width="12" height="8" rx="3" fill="#E3A867" stroke="#A86A32" stroke-width=".8"/>'
      +'<rect x="62" y="40" width="12" height="7" rx="3" fill="#E3A867" stroke="#A86A32" stroke-width=".8"/>'
      +E(36,42,4,3,'#FFFFFF',' stroke="#C9BFA8" stroke-width=".7"')+C(36,42,1.6,'#F2B32E',NO)
      +E(78,38,4,3,'#FFFFFF',' stroke="#C9BFA8" stroke-width=".7"')+C(78,38,1.6,'#F2B32E',NO)
      +E(54,46,1.6,1.1,'#C98A4B',NO)+E(58,47,1.6,1.1,'#C98A4B',NO)+E(50,44,1.6,1.1,'#C98A4B',NO)+E(68,36,1.6,1.1,'#C98A4B',NO)
      +laRau(24,38,.8,-15)+hanhLa(60,38)+hanhLa(70,46))
    +E(100,46,15,15,'#F1DFB4',' stroke="#B9965A" stroke-width="1.1"')
    +C(95,42,.8,'#2B2B2B',NO)+C(101,40,.8,'#2B2B2B',NO)+C(106,46,.8,'#2B2B2B',NO)+C(98,50,.8,'#2B2B2B',NO)+C(104,53,.8,'#2B2B2B',NO)+C(93,48,.8,'#2B2B2B',NO);
  M['che-bap']=bat('#F6DB7A',
      E(62,41,18,5,'#FFFDF4',NO)+L('M48 41 q8 -4 16 0 t12 0','#F3E9D0',1)
      +[[34,44],[40,40],[46,47],[78,44],[84,40],[72,47],[52,38],[86,46],[30,40],[66,48]].map(function(p){return '<rect x="'+p[0]+'" y="'+p[1]+'" width="4" height="3" rx="1.2" fill="#F2B92E" stroke="#C98A16" stroke-width=".5"/>'}).join(''))
    +L('M74 40 L104 14','#E7E1D2',4)+E(72,41,6,3,'#F3EFE6',' stroke="#B9AE96" stroke-width=".8"')
    +laRau(14,70,1,-30,'#5C9E3A');
  M['banh-mi']=BONG+'<rect x="8" y="64" width="104" height="14" rx="7" fill="#D9B48A" stroke="'+VIEN+'" stroke-width="1.3"/>'
    +'<g transform="rotate(-8 60 50)">'
    +P('M14 56 Q14 68 28 68 L92 68 Q106 68 106 56 Z','#D6964A')
    +P('M16 56 l5 -6 l5 6 l5 -7 l5 7 l5 -6 l5 6 l5 -7 l5 7 l5 -6 l5 6 l5 -7 l5 7 l5 -6 l5 6 l5 -7 l5 7 l5 -6 l3 6 Z','#5B9B3A',' stroke="#2F5A1A" stroke-width=".8"')
    +P('M22 55 L44 51 L45 55 L23 59 Z','#F08A2E',' stroke="#B85A10" stroke-width=".6"')+P('M60 52 L84 49 L84 53 L60 56 Z','#F08A2E',' stroke="#B85A10" stroke-width=".6"')
    +E(52,53,9,3.4,'#EBB0A6',' stroke="#B5736A" stroke-width=".7"')+E(76,52,9,3.4,'#EBB0A6',' stroke="#B5736A" stroke-width=".7"')
    +E(36,52,6,2.6,'#C7E08F',' stroke="#6E9A3A" stroke-width=".7"')+P('M90 50 l6 -1 l-1 2 Z','#D93A2B',NO)
    +P('M12 50 Q10 30 34 30 L88 30 Q110 30 108 50 Q60 42 12 50 Z','#E2A552')
    +L('M32 35 l9 -2 M50 34 l9 -2 M68 34 l9 -2 M86 35 l8 -2','#F6D08C',2)
    +'</g>';
  M['goi-cuon']=dia(
      '<g transform="rotate(-12 38 56)"><rect x="18" y="47" width="40" height="18" rx="9" fill="#F4F1EA" stroke="#BDB39C" stroke-width="1.1"/>'
      +'<rect x="21" y="56" width="34" height="6" rx="3" fill="#86C454" opacity=".85"/>'+P('M26 55 A5 5 0 0 1 36 55 Z','#F08A6A',' stroke="#C25A3A" stroke-width=".6"')+P('M40 55 A5 5 0 0 1 50 55 Z','#F08A6A',' stroke="#C25A3A" stroke-width=".6"')+'</g>'
      +'<g transform="rotate(-12 62 64)"><rect x="42" y="56" width="40" height="18" rx="9" fill="#F4F1EA" stroke="#BDB39C" stroke-width="1.1"/>'
      +'<rect x="45" y="65" width="34" height="6" rx="3" fill="#86C454" opacity=".85"/>'+P('M50 64 A5 5 0 0 1 60 64 Z','#F08A6A',' stroke="#C25A3A" stroke-width=".6"')+P('M64 64 A5 5 0 0 1 74 64 Z','#F08A6A',' stroke="#C25A3A" stroke-width=".6"')+'</g>'
      +E(94,58,13,7,'#FFFFFF')+E(94,58,10,5,'#7A3E22',NO)+C(91,57,1,'#E3B37A',NO)+C(96,59,1,'#E3B37A',NO)+C(94,56,.9,'#D93A2B',NO)
      +laRau(70,44,1,-10,'#5C9E3A'));
  M['com-tam']=dia(
      P('M18 64 Q16 50 30 48 Q40 42 50 49 Q58 52 56 62 Q50 72 34 72 Q20 72 18 64 Z','#FFFDF6')
      +L('M28 56 l2 0 M36 52 l2 0 M44 58 l2 0 M32 64 l2 0 M46 66 l2 0 M24 60 l2 0','#E6DFCB',1.2)
      +P('M54 56 Q58 44 76 46 Q96 46 98 58 Q98 70 80 72 Q60 74 54 56 Z','#B8642E')
      +L('M62 52 l26 10 M64 60 l22 8 M70 48 l22 10','#7E3E17',1.3)
      +C(68,58,1.3,'#6FAE35',NO)+C(80,56,1.3,'#6FAE35',NO)+C(74,64,1.3,'#6FAE35',NO)
      +P('M34 44 Q40 34 52 38 Q60 42 54 48 Q46 52 38 50 Q30 50 34 44 Z','#FFFFFF')+C(45,43,4,'#F7B730',' stroke="#D08A10" stroke-width=".8"')
      +C(98,70,5,'#D7EDB0',' stroke="#6E9A3A" stroke-width=".9"')+C(98,70,2.5,'#F3F9E3',NO)+C(108,66,4.5,'#D93A2B',' stroke="#9E2418" stroke-width=".8"')
      +C(18,70,4.5,'#D7EDB0',' stroke="#6E9A3A" stroke-width=".9"')+C(18,70,2.2,'#F3F9E3',NO));
  M['bun-cha']=BONG
      +'<g>'+E(38,70,34,12,'#FFFFFF')+E(38,69,27,8,'#F6F1E7',NO)
      +L('M18 68 q4 -4 8 0 t8 0 t8 0 t8 0 t8 0','#FFFFFF',2.4)+L('M20 64 q4 -4 8 0 t8 0 t8 0 t8 0 t8 0','#ECE7DA',2.4)+L('M22 72 q4 -3 8 0 t8 0 t8 0 t8 0','#ECE7DA',2.4)+'</g>'
      +'<g transform="translate(44 10) scale(.64)">'+bat('#E8A35A',
        C(44,41,7,'#8A4A25',' stroke="#5A2A12" stroke-width="1"')+C(62,44,7,'#94532C',' stroke="#5A2A12" stroke-width="1"')
        +E(78,39,8,4,'#A8603A',' stroke="#5A2A12" stroke-width="1"')
        +P('M30 44 l8 -2 l2 3 l-8 2 Z','#E9F2C8',NO)+P('M70 46 l8 -2 l2 3 l-8 2 Z','#F3B36B',NO)+P('M54 36 l8 -2 l2 3 l-8 2 Z','#E9F2C8',NO))+'</g>'
      +laRau(6,40,1.3,-30,'#4E8A2E')+laRau(14,34,1.2,-10,'#6FAE35')+laRau(22,38,1.1,20,'#4E8A2E')+khoi(84);
  M['banh-xeo']=dia(
      laRau(6,52,1.4,-20,'#6FAE35')+laRau(10,60,1.3,10,'#86C454')
      +P('M22 66 A38 24 0 0 1 98 66 Z','#F2C230',' stroke="#B8781A" stroke-width="1.4"')
      +C(42,54,2,'#E3A030',NO)+C(60,50,1.6,'#E3A030',NO)+C(76,56,2.2,'#E3A030',NO)+C(54,60,1.4,'#E3A030',NO)
      +L('M34 66 q2 4 6 3 M48 66 q2 5 6 3 M66 66 q2 4 6 3','#FFFDF0',2)
      +P('M56 66 A5 5 0 0 0 66 66 Z','#F08A6A',' stroke="#C25A3A" stroke-width=".7"')+P('M80 66 A4 4 0 0 0 88 66 Z','#F08A6A',' stroke="#C25A3A" stroke-width=".7"'));
  M['banh-chung']=BONG+E(60,74,52,12,'#5E9E3C')+L('M14 74 L106 74','#3E7A2A',1)
      +'<rect x="30" y="20" width="50" height="50" rx="4" fill="#3F7F3A" stroke="'+VIEN+'" stroke-width="1.3"/>'
      +L('M36 26 l12 12 M50 24 l18 18 M36 48 l14 14 M60 50 l14 14','#5E9E4C',1.2)
      +'<rect x="42" y="20" width="4" height="50" fill="#E8D7A6"/><rect x="64" y="20" width="4" height="50" fill="#E8D7A6"/>'
      +'<rect x="30" y="32" width="50" height="4" fill="#E8D7A6"/><rect x="30" y="54" width="50" height="4" fill="#E8D7A6"/>'
      +'<rect x="78" y="48" width="26" height="26" rx="2" fill="#F4F1E4" stroke="#3F7F3A" stroke-width="2.4"/>'
      +'<rect x="83" y="53" width="16" height="16" rx="2" fill="#F2C94C"/>'+'<rect x="87" y="57" width="8" height="8" rx="2" fill="#9C5A3C"/>';
  M['xoi-gac']=BONG+P('M6 72 Q30 56 60 58 Q92 56 114 72 Q90 86 60 84 Q28 86 6 72 Z','#5E9E3C')+L('M12 72 L108 72','#3E7A2A',1)
      +P('M26 70 Q28 30 60 28 Q92 30 94 70 Q60 78 26 70 Z','#D9472B')
      +P('M36 54 Q40 38 56 34','none',' stroke="#F07A55" stroke-width="3" stroke-linecap="round"')
      +[[46,44],[58,40],[70,46],[52,56],[66,58],[78,60],[42,62]].map(function(p,i){return '<ellipse cx="'+p[0]+'" cy="'+p[1]+'" rx="1.4" ry=".8" fill="'+(i%2?'#2B2B2B':'#FFF6E6')+'" transform="rotate(30 '+p[0]+' '+p[1]+')"/>'}).join('')
      +L('M30 76 q4 -2 8 0 M80 76 q4 -2 8 0 M54 80 q4 -2 8 0','#FFFFFF',1.6);

  /* Ghép một món thành thẻ tranh 4:3 có nền màu nhạt của góc */
  function the(id,nhan){
    if(!M[id]) return '';
    return '<svg class="ve-mon" viewBox="0 0 120 90" role="img" aria-label="'+String(nhan||'').replace(/"/g,'&quot;')+'" xmlns="http://www.w3.org/2000/svg">'
      +'<rect width="120" height="90" style="fill:var(--ttv-goc-nhat,#FDE8DC)"/>'
      +'<circle cx="60" cy="52" r="40" style="fill:var(--ttv-the,#fff)" opacity=".55"/>'
      +M[id]+'</svg>';
  }
  window.VNE_VE={mon:M,the:the};
})();
