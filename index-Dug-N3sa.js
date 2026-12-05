(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={meta:{title:`Minh Thư & Đăng Khoa — Thiệp cưới 26.12.2026`,description:`Trân trọng kính mời bạn đến chung vui trong ngày cưới của Minh Thư & Đăng Khoa — 15:00 Thứ Bảy, 26 tháng 12 năm 2026.`,siteUrl:`https://minhthu-dangkhoa.github.io/`,ogImage:`og-image.jpg`,ogImageAlt:`Thiệp cưới Minh Thư & Đăng Khoa — 26.12.2026`,siteName:`Thiệp cưới Minh Thư & Đăng Khoa`,themeColor:`#8A1C24`},couple:{groom:{fullName:`Đăng Khoa`,displayName:`Đăng Khoa`,photo:`groom`},bride:{fullName:`Minh Thư`,displayName:`Minh Thư`,photo:`bride`},monogram:{left:`T`,right:`K`},order:`bride-first`,signature:`Thư & Khoa`},date:{iso:`2026-12-26T15:00:00+07:00`,timeZone:`Asia/Ho_Chi_Minh`,lunar:`Tức ngày 18 tháng 11 năm Bính Ngọ`},envelope:{greeting:`Trân trọng kính mời`,guestPrefix:`Kính gửi`,defaultGuest:`Quý khách`,button:`Mở thiệp`,hint:``,letterEyebrow:`Thiệp mời`,reel:[],cutouts:[]},cover:{eyebrow:`Chúng mình cưới`,message:`Chúng mình đã tìm thấy nhau giữa thế giới rộng lớn này.`,image:`hero`,imageDesktop:`heroWide`},invitation:{image:`couple`,eyebrow:`Trân trọng báo tin`,heading:`Lễ Thành Hôn`,intro:`của hai con chúng tôi`,body:`Kính mời bạn đến chung vui cùng gia đình chúng tôi.`,closing:`Rất hân hạnh được đón tiếp!`},showStory:!1,story:[{date:`Mùa thu 2019`,title:`First Meeting`,subtitle:`Lần đầu gặp gỡ`,text:`Một chiều tháng Mười ở hiệu sách cũ phố Đinh Lễ. Cùng với tay lấy một cuốn sách, hai đứa nhìn nhau và bật cười. Cuốn sách ấy đến giờ vẫn nằm trên giá nhà mình.`,image:`story1`},{date:`Tháng 12 · 2019`,title:`First Date`,subtitle:`Buổi hẹn đầu tiên`,text:`Ly cà phê trứng nguội dần bên hồ, câu chuyện thì cứ dài mãi. Hôm ấy Hà Nội lạnh, nhưng chẳng ai muốn về trước.`,image:`story2`},{date:`2020 — 2025`,title:`Our Journey`,subtitle:`Hành trình của chúng mình`,text:`Những chuyến tàu đêm, những lần xa nhau hai múi giờ, những bữa cơm tối muộn. Chúng mình học cách lắng nghe và cùng nhau lớn lên.`,image:`story3`},{date:`Tháng 6 · 2026`,title:`The Proposal`,subtitle:`Lời cầu hôn`,text:`Giữa khu vườn hoa hồng ở Đà Lạt, anh quỳ xuống với chiếc nhẫn giấu suốt ba tháng. Em đã nói “Có” trước khi anh kịp hỏi hết câu.`,image:`story4`},{date:`27 · 12 · 2026`,title:`Forever Begins`,subtitle:`Mãi mãi bắt đầu`,text:`Và hôm nay, chúng mình muốn viết tiếp chương mới nhất của câu chuyện — cùng với những người thương yêu nhất.`,image:`story5`}],events:[{name:`Tiệc Cưới Nhà Gái`,datetime:`2026-12-26T15:00:00+07:00`,timeNote:`15:00 chiều`,venue:`Tư gia nhà gái`,address:`Ngõ số 3 Thân Cảnh Phúc, Phường Chũ, Thành phố Bắc Ninh`,mapUrl:`https://maps.app.goo.gl/tfRLA5VN1gaR5jom8`}],dressCode:``,gallery:[{type:`bleed`,image:`p03`,caption:`Một lời hẹn, trọn một đời.`,captionPos:`above`},{type:`pair`,images:[`p05`,`p09`],note:`những điều nhỏ bé`},{type:`portrait`,image:`p00`,note:`Dịu dàng như ngày đầu gặp gỡ.`},{type:`strip`,tone:`red`,title:`Sắc đỏ`,images:[`p11`,`p12`,`p13`,`p14`]},{type:`pair`,images:[`p01`,`p10`],note:`khoác tay nhau, đi hết đời`},{type:`bleed`,image:`p08`,caption:`Từ hôm nay, mình là một nhà.`,flip:!0}],scheduleSubtitle:`Chiều thứ Bảy, 26 tháng 12`,schedule:[{time:`14:30`,title:`Đón khách`,note:`Trà nước & chụp ảnh lưu niệm`},{time:`15:00`,title:`Khai tiệc`,note:`Lời chào từ gia đình nhà gái`},{time:`15:30`,title:`Lễ cưới`,note:`Cô dâu chú rể ra mắt & cảm ơn`},{time:`16:00`,title:`Tiệc mừng`,note:`Cùng nâng ly chúc phúc`}],rsvp:{enabled:!1,deadline:`Vui lòng phản hồi trước ngày 20.12.2026`,maxGuests:6,provider:`demo`,endpoint:`https://script.google.com/macros/s/AKfycbzUDsBL7xbKKm65mN_AsoRdcfN3da6QEMiuhulmPdYwUfahh5UuFLCvNzg58vokyxawSA/exec`},gift:{enabled:!0,intro:`Sự hiện diện của bạn đã là món quà quý giá nhất. Nếu muốn gửi thêm lời chúc phúc từ xa, bạn có thể dùng thông tin dưới đây.`,accounts:[{label:`Gửi cô dâu`,owner:`PHAM THI MINH THU`,bank:`MB Bank (Quân đội)`,number:`0969936074`,qr:`qrBride`}]},wishes:{enabled:!0,endpoint:`https://script.google.com/macros/s/AKfycbzUDsBL7xbKKm65mN_AsoRdcfN3da6QEMiuhulmPdYwUfahh5UuFLCvNzg58vokyxawSA/exec`},finale:{message:`Cảm ơn bạn đã dành thời gian cùng chúng mình lưu giữ khoảnh khắc đặc biệt này.`,closing:`Hẹn gặp bạn trong ngày vui`,image:`finale`},music:{src:`ngay-vui.mp3`,title:`Canon in D — music box`,playOnOpen:!0,volume:.45},nav:[{id:`cover`,label:`Trang chủ`},{id:`invitation`,label:`Thư mời`},{id:`story`,label:`Câu chuyện`},{id:`gallery`,label:`Album ảnh`},{id:`details`,label:`Thông tin cưới`},{id:`gift`,label:`Mừng cưới`},{id:`wishes`,label:`Lời chúc`}]},t={"27-12":{meta:{title:`Đăng Khoa & Minh Thư — Thiệp cưới 27.12.2026`,description:`Trân trọng kính mời bạn đến chung vui trong ngày cưới của Đăng Khoa & Minh Thư — 16:00 Chủ Nhật, 27 tháng 12 năm 2026 tại Trung tâm sự kiện Thành Nhã, Chiêm Hoá, Tuyên Quang.`,ogImage:`og-image-27-12.jpg`,ogImageAlt:`Thiệp cưới Đăng Khoa & Minh Thư — 27.12.2026`},couple:{order:`groom-first`,monogram:{left:`K`,right:`T`},signature:`Khoa & Thư`},date:{iso:`2026-12-27T16:00:00+07:00`,lunar:`Tức ngày 19 tháng 11 năm Bính Ngọ`},events:[{name:`Tiệc Cưới Nhà Trai`,datetime:`2026-12-27T16:00:00+07:00`,timeNote:`16:00 chiều`,venue:`Trung tâm sự kiện - Tiệc cưới Thành Nhã`,address:`Số 4 TDP Vĩnh Sơn, Xã Chiêm Hoá, Tỉnh Tuyên Quang`,mapUrl:`https://maps.app.goo.gl/fmnJ89otgTUMf76PA`}],scheduleSubtitle:`Chủ Nhật, 27 tháng 12`,schedule:[{time:`11:00`,title:`Lễ thành hôn`,note:`Làm lễ tại gia đình nhà trai`},{time:`14:00`,title:`Tiệc trà`,note:`Tại gia đình nhà trai`},{time:`15:00`,title:`Đón khách`,note:`Tại Trung tâm sự kiện Thành Nhã`},{time:`16:00`,title:`Khai tiệc`,note:`Cùng nâng ly chúc phúc`},{time:`19:00`,title:`Kết thúc`,note:`Cảm ơn quý khách đã đến chung vui`}],gift:{enabled:!1}}},n=`27-12`,r=e=>e&&typeof e==`object`&&!Array.isArray(e);function i(e,t={}){let n={...e};for(let[i,a]of Object.entries(t))n[i]=r(a)&&r(e[i])?{...e[i],...a}:a;return n}if(!t[`27-12`])throw Error(`Unknown WEDDING_EDITION "${n}" — có: ${Object.keys(t).join(`, `)}`);var a=i(e,t[n]),o={introBg:{file:`intro-bg`,alt:``,focus:`60% 55%`},introFlowers:{file:`intro-flowers`,alt:``,focus:`50% 50%`},hero:{file:`pw-02`,alt:`Minh Thư và Đăng Khoa`,focus:`50% 18%`},heroWide:{file:`pw-02`,alt:`Minh Thư và Đăng Khoa`,focus:`50% 18%`},heroCut:{file:`hero-cut`,alt:``,focus:`50% 18%`},stageLeft:{file:`stage-left`,alt:`Minh Thư và Đăng Khoa`,focus:`50% 100%`},stageRight:{file:`stage-right`,alt:`Minh Thư và Đăng Khoa`,focus:`50% 100%`},reelA:{file:`reel-a`,alt:`Cô dâu Minh Thư`,focus:`50% 100%`},reelB:{file:`reel-b`,alt:`Minh Thư và Đăng Khoa`,focus:`50% 100%`},reelC:{file:`reel-c`,alt:`Minh Thư và Đăng Khoa`,focus:`50% 100%`},reelD:{file:`reel-d`,alt:`Minh Thư và Đăng Khoa trong áo dài`,focus:`50% 100%`},reelE:{file:`reel-e`,alt:`Minh Thư và Đăng Khoa`,focus:`50% 100%`},couple:{file:`pw-07`,alt:`Minh Thư và Đăng Khoa cùng đọc thiệp`,focus:`50% 24%`},groom:{file:`groom-portrait`,alt:`Chân dung chú rể Đăng Khoa`,focus:`50% 40%`},bride:{file:`bride-portrait`,alt:`Chân dung cô dâu Minh Thư`,focus:`50% 40%`},p00:{file:`pw-00`,alt:`Cô dâu Minh Thư với bó hoa cưới`,focus:`50% 25%`},p01:{file:`pw-01`,alt:`Khoảnh khắc chú rể chỉnh tóc cho cô dâu`,focus:`50% 25%`},p02:{file:`pw-02`,alt:`Minh Thư và Đăng Khoa`,focus:`50% 30%`},p03:{file:`pw-03`,alt:`Hai bạn khoe nhẫn cưới`,focus:`50% 25%`},p04:{file:`pw-04`,alt:`Minh Thư và Đăng Khoa giữa hoa`,focus:`50% 30%`},p05:{file:`pw-05`,alt:`Cô dâu tựa vào vai chú rể`,focus:`50% 25%`},p06:{file:`pw-06`,alt:`Hai bạn khoác tay nhau`,focus:`50% 30%`},p07:{file:`pw-07`,alt:`Cùng đọc thiệp cưới`,focus:`50% 25%`},p08:{file:`pw-08`,alt:`Chú rể và cô dâu`,focus:`50% 30%`},p09:{file:`pw-09`,alt:`Cô dâu e ấp bên chú rể`,focus:`50% 30%`},p10:{file:`pw-10`,alt:`Chú rể Đăng Khoa`,focus:`50% 30%`},p11:{file:`pw-11`,alt:`Hai bạn trong áo dài`,focus:`50% 35%`},p12:{file:`pw-12`,alt:`Áo dài và chữ Hỷ`,focus:`50% 35%`},p13:{file:`pw-13`,alt:`Bên chữ Song Hỷ`,focus:`50% 30%`},p14:{file:`pw-14`,alt:`Chú rể trong áo dài`,focus:`50% 35%`},finale:{file:`pw-13`,alt:`Minh Thư và Đăng Khoa bên chữ Song Hỷ`,focus:`50% 28%`},qrGroom:{file:`qr-groom`,alt:`Mã QR chuyển khoản cho chú rể`,focus:`50% 50%`},qrBride:{file:`qr-bride`,alt:`Mã QR chuyển khoản cho cô dâu`,focus:`50% 50%`}},s={"intro-bg":{width:1672,height:941,widths:[480,960,1600],alpha:!1,lqip:`data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAACQAwCdASoUAAsAPu1iqU2ppaQiMAgBMB2JYgCdAB5bcLrZErAAAPxyBigs6KeN59VeGjdvNCb6IVT292q3+iPi1xJcIYnDRAA=`,mtime:1796296943989.672},"intro-flowers":{width:736,height:1307,widths:[480,736],alpha:!1,lqip:`data:image/webp;base64,UklGRqoAAABXRUJQVlA4IJ4AAADwBQCdASoUACMAPulgq02pJaQiMBVdUSAdCUATpmHQH9LCyB5vir6B5mBhq1kdFTmYgTjukESaAAD8xolt6p/vX6vXjctDetqXepNKJ5Ji8joxwPiZEGJ/xlC8MInJtnnNWvS4RMt/M4GpBY+lT8gjcLnEuY6kBOkoj8JuYVrg/Tq79FC+kKNjb/bqcEPmKtxRPSWskwQ/IX7Kq3xQAA==`,mtime:1796296940427.4268},"pw-02":{width:2400,height:3600,widths:[480,960,1600,2400],alpha:!1,lqip:`data:image/webp;base64,UklGRoIAAABXRUJQVlA4IHYAAAAQBQCdASoUAB4APuVgo02pJaMiMAwBIByJYwC9WFZK4hdeH8w7/LjopM75nlAu45gAAP7IOyAR6aj/Ia9mLhPcaGSQp/PL0sE8OMHAeKM1AVLBuCnzP48w5zhwl/HDJdRgeMS+bGv3XSGViSUmh+30+pXlcAAA`,mtime:1796296941839.3008},"hero-cut":{width:2400,height:3600,widths:[480,960,1600,2400],alpha:!0,lqip:`data:image/webp;base64,UklGRqgBAABXRUJQVlA4WAoAAAAQAAAAEwAAHQAAQUxQSMkAAAANuTJE9D80cBxJcuRo+f+Pai2MFR5pZ1NZ0+i1CEyj6C7mATsAzYgJmICdvKF7XoldvBA5Y5/no2eZetAiJzyP+L1KK+IQUwcyqmpbqhM54q4na2sWy6krJSMH6nHL8ozZiV7O6VODjFhtOWahf9XN+8DZkCsx/VwrEYCHh1X7zL7S/lkFKA1SRqP2JjGURWkCkJZFNrDtt7cukPeeZSRqfPZmTmanGoCMpClBy7ZWH7i1T5kDvqo4o/4nxwBRmUz1zRkGMx3n3QoAVlA4ILgAAACQBQCdASoUAB4APulcp02pJSOiN/VYASAdCWIAzNGLwm2C/3UvEJdfHhVVehSipv+XPKx1YgD+686RyfHHPooyCvU3NlX9yPe++45Ndp+S2C0tfkRZgk8rnR869ISySsp6znSk7c62wE2yDGomrBPAY6m5rJ+R5M8a3/ycmfyPAaqt8+n+cpDkNWXuRRdvWN8aF/ovtyQB1d9gLN/g+dGwnFf7QfCMaVfbTPEzvRTJYAC9+KbnAAAA`,mtime:1796296943579.1162},"stage-left":{width:810,height:1345,widths:[480,810],alpha:!0,lqip:`data:image/webp;base64,UklGRloCAABXRUJQVlA4WAoAAAAQAAAAEwAAIAAAQUxQSJUBAAANuS5E9D88cpxtUyRn18zMzPb9Q9+E2U6ZGfsMn1RSRXuA0Rf86sxMLf3Bp442MpZU0USOJiqrojlASxETMAEzgUVWWeepS8575vMuh2x1znEnbLLfesAs6J5H9Pk+3rTEAmmfx55YSIAq08SXau2hQLpXEcgsafAVHuiUuFheJnUFdLc7Jja/1lBKGj73n0IHZFoiclvG10x69X0OcKBjBWu04G0qee4ugiX8yOgGldi63Rb7NURTqHD/YRgTGMVYIZoIhQQQAFKX4SaQgPBasdAhI9FURgdDaptISqIENkFIAiTK9SYr3SsghDfKzDIEoikDY0uanA2AitYlEU3p9HYSgjcCnJ9//UBzOTnflbFcbxAAUF0IoNsrMrkLuqrzuNy0JANkYZZXM51i7D/XYZIgGdzpsl/H9NWzA5Ay6UFgXi3HEZNBBN2DlPk/ukahEI4MhCFMIzcL2cNQ5HIhDD+qr6QIdwVIEGz0o+S3/66jw9IAVAQLhf1cvKGDRiGpttGyJ7b9tJhQygQx5qyOOXJcAwAAVlA4IJ4AAAAQBgCdASoUACEAPu1mrU+ppSQiKrgMATAdiWUAzNGLVDxjXQU/7qF2fiiQEGzZPLnyywW14KTDXQAA9GTfQzdJrfEhC4vvDTsPWXZK/OMNNEXHfrI/pko7QwQYrAdrIfRIZZCb5pydTgQA2FfI5affFRI005QBQmDFTTVwB7mjZamCdTJQf6s0wLF4Mq/6O3NGEjyGcUFVz46NRAAAAA==`,mtime:1796296944477.206},"stage-right":{width:878,height:1351,widths:[480,878],alpha:!0,lqip:`data:image/webp;base64,UklGRkgCAABXRUJQVlA4WAoAAAAQAAAAEwAAHgAAQUxQSHoBAAANuS5E9D80kp1tU2TlHNxdd9wE938BrjtfsXR36J57+CqFw5e/cfrPh0OlkllNUpWglYgJmIC56C62zha3HXHCJjstsctey+ywHrrzcM1pVy10yR2HDcvdcFNmDxZhKlZaURyus9KTYVc01tZuqfXXRS86ZC7tBX+tccYYfrWcOlhAViqq4pNxozh90iE0siLJx3BVXOovAILBmqtRBIf4EYBcFhwoJICUvDMIvQIglY57DnBMVBAAEALZJ5UEgC6FiH6msQAkEAInKFkARFKGiSw1AiBNmCyOvwACpswekebWMSGjK4TsIggqFPbApJwBOSWhV+bI5gCdpa+UkFeISHCXIRNASY2P8sAEZqUXGYBSa1O38HFKhywQAIRhWov/XYmVJUUAoK1iOZTwbvYlhHbZa3Y+Zr1ryla3O+X7edUBQP4rYMxVYRhnIUIUPCSPF4iOo1pYo3oot7HkMU5XMwAH2PAoIpk7le2RHs2AF0YGm1mFSzmHBABWUDggqAAAAHAEAJ0BKhQAHwA+7WytUimlpCKoCAEwHYljAAPjkFosOVdyQ/55ltOvnaAAANqtzncDbICP5g8GnMYcfIBzOwsP6TGHWIRPaJfgNw9+9OB217h9lmT814mQ+5Y0f/Meg3+j0dtTpT6OoHHwM6+0FmbPVb+jxco01fCSThvByvm/12rzwV+1Ui0X8vI6bd7zBysFJ6VVAqDQ3KNfQlH66kNcO1VNG9YAAA==`,mtime:1796296940947.156},"reel-a":{width:955,height:1560,widths:[480,960],alpha:!0,lqip:`data:image/webp;base64,UklGRpYCAABXRUJQVlA4WAoAAAAQAAAAEwAAIAAAQUxQSLQBAAANuTJE9D9EUmtrcyRH3nvvk1D+XEhHVMwz770EZoL40I8qgOFKoMnHflJpLG/0s490GBtAkUpgAljeCqBIBbABTACDIiZgAg7EQfjrsHPuueq1Bx766rYbzjoEAIL1l/bDC098V49q73zxGwAcEanZANQZJwBjiMAln9gf8m9+SueZrYcydgC3vDQX8bPxAhTUanAA/aMWjccdI7IxFYMRj/UaripCFlFNBB6575RoHQEgoo9bdWCjXNdhZiAnbQfP4s4Hm72TciuCCJAyYucNazukU/AhepYLK1MbPCUB5lancKp32m6OLAByJMEZoqkkhQApPACADCtGAhDFgABEqLlVQCqekjtAbz7WXOEqqBMHALKyOWO154PQvGbzBRdrLw3dE9tWAECv+z2PEHtgmDE5gZ592tiK0JSmf+OuhIikzXBaCEBOfAvMYNYwv7JHAB4dRSApn/N/GCA3i5UcCJt97gQAH4D9ANnkdU0sSt6Tu1wNa7QlQMqluEueKkEtkIHWIkgHISwKvdYypN58bpVLIEz73GaOc+0QF9iQgnMdrKbWiUWxNdfGy7ipQSyXDUwrVlA4ILwAAAAQBgCdASoUACEAPu1krU6ppaSiMBVaqTAdiUAY/LFo/gAIFT6DHzrFkidmYy+/tqFBaxm8owE0wAAAzdQqkHUYZqn9gN6oWVk93mor40nF87ugjCPkK4kr1o/tjBiJg/ocAb108Cqlkv2PxwG97wnFX8ylsPJi+NtmMQelUhnOC5Imx+LYhzNd/rgPdeujFv8Bg2upY2NBgki6IwCmMveIXcoDW/PJi09SMEgc9/4aDjOGGWzuPSzzwM8AAA==`,mtime:1796296940374.1604},"reel-b":{width:814,height:1349,widths:[480,814],alpha:!0,lqip:`data:image/webp;base64,UklGRl4CAABXRUJQVlA4WAoAAAAQAAAAEwAAIAAAQUxQSIkBAAANuTJE9D80slRrUySpx93dZSGz9NmIu7u7Z67hCxJa4+PP8Ymfr56qyQmopx4iYbSImIAJmAgsscZGL11w3gsb7HHYdqccdcxWB3wFFgGeeI6rhXjXCtcsdsQhTxUArywTInw5i8WRPQgAsj0ThZkUu8TctiEFEAyPYJVPk1roYpn8FWMCshKWQj/w9r6iycajgd4Jv4A+x67tH8rNSo8RQTYmJ4MwOYnhcHKtX3IFZigWxy8aitoWAq0HghEEoAIQAVkAhPeKHUAYeqKmsXOZddlqCF2hudFRt0jyQDdXlZm5CApCpcxIyuioyZK9pZFgHeWebobeaigrq40hZdUBhK/XLPhyqKtMrpM4mVxVNBEWnA63CsGBC34MfPApKbyPAPT7ptxswhJVIRp//nGZAfY+UVRepR+NQ++okblT05aUUPlCGaPxba4gu4LGBSCMnxo182Wp4lDKbllC17GdDHfQEcIQGGR5KXmynb/MYUnjZolmBAWx+VWuIGCxDH4hOIKwVDOYDAAAVlA4IK4AAACwBQCdASoUACEAPulep02pJSOiNVQMASAdCWUAyrQHil4LlfB9FhJ48AutNSLvTt3aqGw6Y0AAzJWdn0jwAXvpvdW8xseH54lrxb7x/Fi0HF95b11pV5yOo8HygH5TqSY+AId5Slxb2jrtgIrfo9pSFGr4RkXmBFnHBjKcFi4JmFSmFHiwTdhlxd0ecqvLhCtqb+eRnsN0GoSDwrUDqmgablJLEt1cS8AjRSTAAAA=`,mtime:1796296941503.0557},"reel-c":{width:1132,height:1559,widths:[480,960,1132],alpha:!0,lqip:`data:image/webp;base64,UklGRt4BAABXRUJQVlA4WAoAAAAQAAAAEwAAGwAAQUxQSCYBAAANuS5E9D80shTbdm0lv2dOLbAn9t8u2AghZ31x24W5OPjnZB/Thb2Yhq/NMntgL7hfj4gJmICNAHZdct5LT62vueu2Oy676YYdOL4l/bXn7nngCf9+yzObKJ4w+dlD9ti2pMcroggwvf1dXthD7cvWexsGeNZlFQnE+pw6r1acQUc9W5JAYMJFYe0XEBg9CaDWJbH+uxLI2jDh+Luk5wVLJ4zW/Jhqc3j+MrGiBk6tGKQgVoqnADA6PfoQCkWAkyQvydAI+FjWJZwM7jbAAsLndA6bS4T65eM0+iOBUrPO+W8Hi9TEHDa9wVj+srVAMYeo7l4mfYFBKBTlktyyQDCSggulA/arhlWPEtnMqfl9QYmnOADEeJskcbKPRBV9uQrEqQrBRgRWUDggkgAAALAFAJ0BKhQAHAA+7VyqTimko6IwGAwBMB2JZQC1G47lpAkGp80naGVCZDF/xT5cBdhvxa3cAADh9AD/Um+vAjfqivGWo/ScVDUXgff1mNgp2mtQq+jegjorgQgcFg/AfwiKmYAtOuARyz29vOM7l7ml4JpnH6IXfeDD6dmaSg3KfXvwjcsn8qKYkBZIjfAvNgAA`,mtime:1796296942477.4307},"reel-d":{width:694,height:1292,widths:[480,694],alpha:!0,lqip:`data:image/webp;base64,UklGRpgCAABXRUJQVlA4WAoAAAAQAAAAEwAAJAAAQUxQSNcBAAANmQswRPQ/EsmtbVu1GzIzs+tw/wn2wMzMjL+GHZ3ohabcDbxkZ8fwypBysk+2Db+AX8B3fpPbgLqQC7jJLUAFuABFERMwAaOX22iN2444Z8wmg8FOez102H53vd1llVG4bzG2Wmnqjqceu+w0Yp+lFssj9GfSuCX6T5gkz4wpwLw8EHVBLEptzVnVBUuWP9aGTIgWy/RZF0supmCV5ZqHhR+bqVYfV7NPt6wwyK1FuSGVvw05tZbKRFv+dRoOh/1/3qr7GAv/S7OBpSandu4vmEvXVV7VGthZRj/T4YnMPjHsE6Vt0BCAIIMrA3AWEK+VODWHV4U3Sjb15y2I3i35MQPvknoTL5rMbtYLS6DeUwPqqQqfTyg10HM0MX1eUlPVi8iO7iG4s46TCwLhIQIqBbnz4gC9OhqjYt6jyUgUVA1wgmjgSRGCqghSIGpj8x1DDIiUACDTikhClkBBpOAFns0CqSXhAUHRKtNVw+VRqgeUQRkyS435yMUyQEZ2V9BLdMxCCCAiFYQKmNFM1dcJ8IAyHWEgAAUsaB6EokUGAbgogBIC53ULfQJm1nWQC844a1ytFZam+oMFJWSRSFNT5vDCucmuncpdBrReOzEviF0fVlArKQAAVlA4IJoAAADQBQCdASoUACUAPt1apU2opSOiOrZoARAbiWMApxQWbosdAo++LbWNWdQ1A+JLLow/v44x6dUAAP7voLwPYwev0VecfbxdD5eDE4eQYZLxelYCorkVCth+dxuzidoKNuxsgasoOVNwQzgx0OqieJo1NSIeVdVbOBZP1YN/9q22R0Wrj0nCYdiyYN6UN8CHTmbMaHUMl6GUgAAA`,mtime:1796296941943.294},"reel-e":{width:878,height:1351,widths:[480,878],alpha:!0,lqip:`data:image/webp;base64,UklGRkgCAABXRUJQVlA4WAoAAAAQAAAAEwAAHgAAQUxQSHoBAAANuS5E9D80kp1tU2TlHNxdd9wE938BrjtfsXR36J57+CqFw5e/cfrPh0OlkllNUpWglYgJmIC56C62zha3HXHCJjstsctey+ywHrrzcM1pVy10yR2HDcvdcFNmDxZhKlZaURyus9KTYVc01tZuqfXXRS86ZC7tBX+tccYYfrWcOlhAViqq4pNxozh90iE0siLJx3BVXOovAILBmqtRBIf4EYBcFhwoJICUvDMIvQIglY57DnBMVBAAEALZJ5UEgC6FiH6msQAkEAInKFkARFKGiSw1AiBNmCyOvwACpswekebWMSGjK4TsIggqFPbApJwBOSWhV+bI5gCdpa+UkFeISHCXIRNASY2P8sAEZqUXGYBSa1O38HFKhywQAIRhWov/XYmVJUUAoK1iOZTwbvYlhHbZa3Y+Zr1ryla3O+X7edUBQP4rYMxVYRhnIUIUPCSPF4iOo1pYo3oot7HkMU5XMwAH2PAoIpk7le2RHs2AF0YGm1mFSzmHBABWUDggqAAAAHAEAJ0BKhQAHwA+7WytUimlpCKoCAEwHYljAAPjkFosOVdyQ/55ltOvnaAAANqtzncDbICP5g8GnMYcfIBzOwsP6TGHWIRPaJfgNw9+9OB217h9lmT814mQ+5Y0f/Meg3+j0dtTpT6OoHHwM6+0FmbPVb+jxco01fCSThvByvm/12rzwV+1Ui0X8vI6bd7zBysFJ6VVAqDQ3KNfQlH66kNcO1VNG9YAAA==`,mtime:1796296941114.842},"pw-07":{width:2400,height:3600,widths:[480,960,1600,2400],alpha:!1,lqip:`data:image/webp;base64,UklGRoQAAABXRUJQVlA4IHgAAABQBQCdASoUAB4APuFipE2opiOiMAwBEBwJZQDI1CP/9Ewk0BcwSfGc5DAsHj8Vf5c3VgAA/pe4EWzilIeVfRyRHZOc4+fcPAijWqUyvsICYeVw521sdFLY0arCBwWfTRezbPUmstl4CDT2mfl4X/e7S+Sc7ZMAAAA=`,mtime:1796296940003.168},"groom-portrait":{width:900,height:1200,widths:[480,900],alpha:!1,lqip:`data:image/webp;base64,UklGRoIAAABXRUJQVlA4IHYAAABwBQCdASoUABsAPuFgpU2opaOiN/VYARAcCUAY5N13hBLUxAZuWeEb+p66o7Xj5TteB9koAP7vx4ELX45yt6t2kvnTAOQKQKSVcILFU+h8T00gTo9mluv9w9SUxvKQAg/zbMbdV3AnV8v5ZfgwyHX0O8wDmyAA`,mtime:1796296942595.5957},"bride-portrait":{width:900,height:1200,widths:[480,900],alpha:!1,lqip:`data:image/webp;base64,UklGRpIAAABXRUJQVlA4IIYAAADwBACdASoUABsAPu1mqk8ppaOiKA1RMB2JYwC90BEJe69gJt5DaT8dAjahMUdg5UAA/tMXBDUndjrvuLdTlmEc2+S0KyMvjm5lm/Snsm8qpV/ksWSuQXRYdTj0niZ4OncBrMgI9al4Y0JrWi8ZJ+RNwsUAB52SNFS9jxzgd51CjYaqueAAAA==`,mtime:1796296942281.8105},"pw-00":{width:2400,height:3600,widths:[480,960,1600,2400],alpha:!1,lqip:`data:image/webp;base64,UklGRnIAAABXRUJQVlA4IGYAAABwBQCdASoUAB4APtVYok2oJaMiN+gBABqJZQDKtDVlC+7+Wge7yv7kBo45bH91OfF/kSDAAP61wGhn0puepZGGyAeM7a3HMkGMTFgC1TEwPOx9ebNeXCm6X+iGPjJoCuL7mrnK4AA=`,mtime:1796296940213.8528},"pw-01":{width:2400,height:3600,widths:[480,960,1600,2400],alpha:!1,lqip:`data:image/webp;base64,UklGRoQAAABXRUJQVlA4IHgAAABQBQCdASoUAB4APt1UpE2opKOiN/qoARAbiWMAygAj/Pqa6OuYRFu0yZwYimvIHlG/pwAA/mXLhzZVD0WiVb5w6369gsbEGSzD/jiM6k46mU7YPrUvtf3Q75p4c96sppaIIkGFil3VSdV+2/JJQpinxHvjwoUkAAA=`,mtime:1796296941731.5664},"pw-03":{width:2400,height:3600,widths:[480,960,1600,2400],alpha:!1,lqip:`data:image/webp;base64,UklGRooAAABXRUJQVlA4IH4AAAAwBQCdASoUAB4APuVgp02pJaOiMAwBIByJQBf9gyeRgPKQjOT5kuzF/5eLPvZTNXUvYAD+sZJr3e+1pmIAgRgR/mB0/qtIsCiUvQCavyTOO69p8fM6u4b4XaKV7fkSUyDBQDg0hQG9Y7GtZZ+2iCdsPulfsKaTtSM5oiAAAAA=`,mtime:1796296942789.3132},"pw-04":{width:2400,height:3599,widths:[480,960,1600,2400],alpha:!1,lqip:`data:image/webp;base64,UklGRoQAAABXRUJQVlA4IHgAAABwBQCdASoUAB4APu1kqk2ppaQiMBgMATAdiUAYmwr+HAp6yOtV49Y5qZVzIZpLHTB40EYAAP7e2uDyO9PRa8mUAHTXgo5yv/RKwVmWVYT7kHZQPiTZ7HV8Ln9bsbMVfiROIpZDrBgXnX8EZd6t2XYML/M/V7Q0oAA=`,mtime:1796296941627.9265},"pw-05":{width:2400,height:3600,widths:[480,960,1600,2400],alpha:!1,lqip:`data:image/webp;base64,UklGRoIAAABXRUJQVlA4IHYAAABwBQCdASoUAB4APu1urVGppqQiqAqpMB2JZQDM0BI2ZtL5bphSdchg3s3uKf0xW7aAYMoAAP6Xtxj729BVsNGn4HSh4aq032VGGrT+S4CAXJIwChmt+1G46wrDGc9d4cTWft2d1CCCGa+VEiQ2TorASCIvwkgA`,mtime:1796296942699.0676},"pw-06":{width:2400,height:3600,widths:[480,960,1600,2400],alpha:!1,lqip:`data:image/webp;base64,UklGRoQAAABXRUJQVlA4IHgAAABQBQCdASoUAB4APuVipk2pJaOiMAwBIByJYwDBzFfw4fF933wClKoTvgoAn0sg4zmKQwAA/utLiUh8qM+ymt4dDpX1v5W7CrG6kUbX3fHVszzx7Fd1sPyYWPoRn+GPYptY5ApKofadN8p742ShsK/zPnmGUz6wAAA=`,mtime:1796296942574.8247},"pw-08":{width:2400,height:3600,widths:[480,960,1600,2400],alpha:!1,lqip:`data:image/webp;base64,UklGRoQAAABXRUJQVlA4IHgAAABQBQCdASoUAB4APt1cpE2opaOiN/qoARAbiWMAvdBYf/4zDUjNj8Ll11+X0pJ6fvvB7SAA/rW+dsoqbPw1XlWhNbxq8WaPg3IzuZf146Bhp33RxY1QaKFab8rNuUArFyift7PAA3jX3EwgF4coxKpzzzfbbPIAAAA=`,mtime:1796296941217.8997},"pw-09":{width:2400,height:3600,widths:[480,960,1600,2400],alpha:!1,lqip:`data:image/webp;base64,UklGRoQAAABXRUJQVlA4IHgAAACQBQCdASoUAB4APu1orE8ppiQiMBgIATAdiWMAwNw1dugy3jJdHKxjC273H/3u0J2JL25YAAD+l7izZgMnDSSRf4vBypp2MkhQrRGcBAy2o5UA/Z3rRInwYUm2zPfdKC7cNkt2n+cXcR40W4RZlgmyxHJFZ+PMAAA=`,mtime:1796296940074.2356},"pw-10":{width:2400,height:3600,widths:[480,960,1600,2400],alpha:!1,lqip:`data:image/webp;base64,UklGRoAAAABXRUJQVlA4IHQAAADwBACdASoUAB4APt1WpU2opKOiN/qoARAbiWMAwzRXb+BnTzvZ92265k2JIVcoB4AA/u1b3qzFumlJhNGdD7sh9znXdL3Ma6++m/YarTGq5RRrlpbJOQwELqc1ws0vPmRBMHmXZnoK6BYzfaZKVqR3cGugAA==`,mtime:1796296942069.6343},"pw-11":{width:2400,height:3600,widths:[480,960,1600,2400],alpha:!1,lqip:`data:image/webp;base64,UklGRpgAAABXRUJQVlA4IIwAAACQBQCdASoUAB4APu1krFAppSQisBgIATAdiWIAuzNaRCAVC0meErqv900AVIK8sXl8wZ5sYAD+6TgM4HbnJXxnfaPKHDk6V2XVhf8ZGQK07NJbXYcHWxWgdZ4zJeNJAKEfO7Mk2tq3wnkWrDZmsNdmgXpADBIhtpZdsS5z1zBfoargGvo/OjsqBkAAAA==`,mtime:1796296941348.779},"pw-12":{width:2400,height:3600,widths:[480,960,1600,2400],alpha:!1,lqip:`data:image/webp;base64,UklGRogAAABXRUJQVlA4IHwAAABQBQCdASoUAB4APu1kq0+ppSOiMBgIATAdiWQArDMhgakGJHcBxNp4LRmK+Bfif5CHrAAA/uvZWmPkiAJjhujakwL0qJgwz998m34oXA7TyFEMMtXcFqSNlCUXeVuTqXpABxZMrAvzpE04pxfixoJ3tcF8eRv/tJXBDoQA`,mtime:1796296943853.4841},"pw-13":{width:2400,height:3600,widths:[480,960,1600,2400],alpha:!1,lqip:`data:image/webp;base64,UklGRpQAAABXRUJQVlA4IIgAAAAwBQCdASoUAB4APtleo02oJaMiN/qoAQAbCWoAnTLfA0KuxGv/dDjB9SsgcNYLJO6bwAD+5Itbsql4MY+L/RbezgLLike6Ar5cz7z/8m3rD44xOHhP+PH6g6ye9Hq2fq9Td9Bz3t14xnWXPYElTkdJdPXjGTbg1xAzT6h4pDoohR+kNmpAAAAA`,mtime:1796296942230.865},"pw-14":{width:2400,height:3599,widths:[480,960,1600,2400],alpha:!1,lqip:`data:image/webp;base64,UklGRo4AAABXRUJQVlA4IIIAAAAQBQCdASoUAB4APu1mpU4ppaMiMBgMATAdiUAVgAId/HzeLpvF8yw8MKRFaU35IbAAAP7o4nUw4bSqY2knZW3XKEYZD+Pj6vjb1YiGKUEapzNDGefeD60gr514hh+TI61Kd4N9If4jLXojYdHfGyzqKuWqZq1TS74R/HF2riD8QAAA`,mtime:1796296940782.883},"qr-groom":{width:720,height:720,widths:[720],alpha:!1,lqip:`data:image/webp;base64,UklGRmgAAABXRUJQVlA4IFwAAADQBACdASoUABQAPu1oqk+ppiOiKA1RMB2JaQDQVBEdGk3m3uuc0kX0MKsoSI3mAAD+yWCamTZ0VFwJ7ugwNtBzi/PO1gRecHuYmW97LeGhA8wtgYubWLkchxIAAA==`,mtime:1796296939909.8867},"qr-bride":{width:720,height:720,widths:[720],alpha:!1,lqip:`data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAABwBACdASoUABQAPu1qqk+ppiOiKA1RMB2JaQAAKc+7iRutQ1QB6lC1bHI8AAD+yWNA121nRfwbGToEN2Dglkt3fcLUrFfiVdstxST77VBBpqahCCpAAAAA`,mtime:1796462853608.4307}};function c(){let{groom:e,bride:t,order:n}=a.couple;return n===`groom-first`?[e,t]:[t,e]}var l=(e=``)=>String(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),u=(e,t=document)=>t.querySelector(e),d=(e,t=document)=>[...t.querySelectorAll(e)],f=()=>window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,p=`./`,m=e=>/^(https?:|data:)/.test(e)?e:p+e.replace(/^\//,``);function h(e){let t=o[e];if(!t)return null;let n=s[t.file];return{...t,m:n}}function g(e,{sizes:t=`100vw`,eager:n=!1,className:r=``,alt:i}={}){let a=h(e);if(!a||!a.m)return`<span class="ph ph--missing ${r}" role="img" aria-label="${l(i??a?.alt??`Ảnh`)}"></span>`;let{m:o}=a,s=o.widths.map(e=>`${m(`${a.file}-${e}.webp`)} ${e}w`).join(`, `),c=o.widths[Math.min(1,o.widths.length-1)];return`<span class="ph ${r}" style="--lqip:url('${o.lqip}');--ar:${o.width}/${o.height}">
    <img src="${m(`${a.file}-${c}.webp`)}" srcset="${s}" sizes="${t}"
      width="${o.width}" height="${o.height}" alt="${l(i??a.alt)}" style="object-position:${a.focus||`50% 50%`}"
      ${n?`loading="eager" fetchpriority="high"`:`loading="lazy"`} decoding="async" draggable="false" />
  </span>`}function _(e){let t=h(e);if(!t?.m)return null;let n=t.m.widths[t.m.widths.length-1],r=t.m.widths.find(e=>e>=1600)||n;return{src:m(`${t.file}-${r}.webp`),srcset:t.m.widths.map(e=>`${m(`${t.file}-${e}.webp`)} ${e}w`).join(`, `),w:t.m.width,h:t.m.height,alt:t.alt}}function v(e=document){e.addEventListener(`load`,e=>e.target.tagName===`IMG`&&e.target.closest(`.ph`)?.classList.add(`is-loaded`),!0),e.addEventListener(`error`,e=>e.target.tagName===`IMG`&&e.target.closest(`.ph`)?.classList.add(`is-broken`),!0),d(`.ph img`,e).forEach(e=>e.complete&&e.naturalWidth&&e.closest(`.ph`).classList.add(`is-loaded`))}function y(e,t){let n=new Date(e),r=e=>new Intl.DateTimeFormat(`vi-VN`,{timeZone:t,...e}).format(n),i=Object.fromEntries(new Intl.DateTimeFormat(`en-GB`,{timeZone:t,day:`2-digit`,month:`2-digit`,year:`numeric`,hour:`2-digit`,minute:`2-digit`,hour12:!1}).formatToParts(n).map(e=>[e.type,e.value])),a=r({weekday:`long`});return{date:n,day:i.day,month:i.month,year:i.year,time:`${i.hour}:${i.minute}`,weekday:a.charAt(0).toUpperCase()+a.slice(1),dotted:`${i.day} · ${i.month} · ${i.year}`}}function b(e){return l(e).split(/\s+/).map((e,t)=>`<span class="w"><span class="wi" style="--i:${t}">${e}</span></span>`).join(` `)}var x=e=>[`I`,`II`,`III`,`IV`,`V`,`VI`,`VII`,`VIII`,`IX`,`X`][e-1]||e,ee=2;function S(e,t,n){return ee+=1,`<header class="chapter-head" data-reveal>
    <span class="chapter-head__mark" aria-hidden="true"></span>
    <h2 class="chapter-head__title" id="t-${e}">${l(t)}</h2>
    <p class="chapter-head__sub">${l(n)}</p>
  </header>`}function C(e){let t=u(`#toast`);t||(t=document.createElement(`div`),t.id=`toast`,t.className=`toast`,t.setAttribute(`role`,`status`),t.setAttribute(`aria-live`,`polite`),document.body.appendChild(t)),t.textContent=e,t.classList.add(`is-on`),clearTimeout(t._h),t._h=setTimeout(()=>t.classList.remove(`is-on`),2200)}async function w(e){try{return await navigator.clipboard.writeText(e),!0}catch{let t=document.createElement(`textarea`);t.value=e,t.setAttribute(`readonly`,``),t.style.cssText=`position:fixed;opacity:0`,document.body.appendChild(t),t.select();let n=document.execCommand(`copy`);return t.remove(),n}}var T=e=>Math.round(e*100)/100;function E(e,t,n,r,i=.38){let a=r*i,o=`M0 0 C ${T(r*.25)} ${T(-a)} ${T(r*.75)} ${T(-a*.9)} ${T(r)} 0 C ${T(r*.75)} ${T(a*.9)} ${T(r*.25)} ${T(a)} 0 0 Z`,s=`M${T(r*.06)} 0 Q ${T(r*.5)} ${T(-a*.12)} ${T(r*.9)} 0`;return`<g transform="translate(${T(e)} ${T(t)}) rotate(${T(n)})"><path d="${o}"/><path d="${s}" stroke-width="0.6"/></g>`}function D(e,t,n,r){let i=(1-r)**2*e[0]+2*(1-r)*r*t[0]+r*r*n[0],a=(1-r)**2*e[1]+2*(1-r)*r*t[1]+r*r*n[1],o=2*(1-r)*(t[0]-e[0])+2*r*(n[0]-t[0]),s=2*(1-r)*(t[1]-e[1])+2*r*(n[1]-t[1]);return{x:i,y:a,a:Math.atan2(s,o)*180/Math.PI}}function O({leaves:e=9,bend:t=26,buds:n=!0,className:r=``}={}){let i=[60,255],a=[60-t,140],o=[60+t*.35,12],s=`<path d="M${i} Q ${a} ${o}"/>`;for(let t=0;t<e;t++){let n=.12+t/e*.8,r=D(i,a,o,n),c=t%2==0?1:-1,l=34-n*18;s+=E(r.x,r.y,r.a+c*48,l)}if(n){let e=D(i,a,o,1);s+=`<g transform="translate(${T(e.x)} ${T(e.y)})"><path d="M0 2 C -9 -4 -8 -16 0 -22 C 8 -16 9 -4 0 2 Z"/><path d="M0 0 C -3 -7 -2 -13 0 -17 M0 0 C 3 -7 2 -13 0 -17" stroke-width="0.6"/></g>`,[.35,.62].forEach((e,t)=>{let n=D(i,a,o,e),r=t?-1:1;s+=`<path d="M${T(n.x)} ${T(n.y)} q ${r*10} -6 ${r*16} -16"/><circle cx="${T(n.x+r*16)}" cy="${T(n.y-18)}" r="2.2"/>`})}return`<svg class="orn orn-sprig ${r}" viewBox="0 0 120 260" fill="none" stroke="currentColor" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`}function k({className:e=``,withLeaves:t=!0}={}){let n=``,r=[];for(let e=0;e<=Math.PI*4.2;e+=.18){let t=2+e*2.15;r.push([100+Math.cos(e+.6)*t*1.08,88+Math.sin(e+.6)*t*.82])}return n+=`<path d="M${r.map(e=>e.map(T).join(` `)).join(` L`)}" stroke-width="0.8"/>`,[{r:34,n:5,off:.3,cup:.42},{r:48,n:6,off:.9,cup:.36},{r:60,n:7,off:.1,cup:.3}].forEach(({r:e,n:t,off:r,cup:i},a)=>{for(let o=0;o<t;o++){let s=r+o/t*Math.PI*2,c=s+Math.PI*2/t*(1.12+a*.06),l=100+Math.cos(s)*e*.78,u=92+Math.sin(s)*e*.62,d=100+Math.cos(c)*e*.78,f=92+Math.sin(c)*e*.62,p=(s+c)/2,m=100+Math.cos(p)*e*(1+i),h=92+Math.sin(p)*e*(.78+i*.7),g=`M${T(l)} ${T(u)} Q ${T(m)} ${T(h)} ${T(d)} ${T(f)}`;n+=`<path d="${g}"/>`;let _=100+Math.cos(p)*e*.86,v=92+Math.sin(p)*e*.7;n+=`<path d="M${T((l+_)/2)} ${T((u+v)/2)} q ${T(Math.cos(p)*4)} ${T(Math.sin(p)*3)} ${T(Math.cos(p+.6)*7)} ${T(Math.sin(p+.6)*5)}" stroke-width="0.6"/>`}}),n+=`<path d="M100 150 C 98 175 104 200 96 236"/>`,n+=`<path d="M100 150 c -10 4 -22 2 -30 -6 M100 150 c 10 5 22 4 31 -5 M100 151 c -2 8 -8 13 -15 15"/>`,t&&(n+=E(99,190,-150,46,.42)+E(100,206,-28,42,.42),n+=`<path d="M97 222 l -6 4 M101 172 l 6 -3" stroke-width="0.7"/>`),`<svg class="orn orn-rose ${e}" viewBox="0 0 200 240" fill="none" stroke="currentColor" stroke-width="0.95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${n}</svg>`}function A({className:e=``}={}){return`<svg class="orn orn-corner ${e}" viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="0.9" stroke-linecap="round" aria-hidden="true">
    <path d="M6 70 C 6 34 20 12 52 8 C 70 6 82 14 80 26 C 78 36 66 38 60 31 C 55 25 60 18 67 20"/><path d="M8 70 C 10 50 16 40 26 34 C 34 30 40 34 38 40 C 36 45 30 44 30 40" stroke-width="0.7"/>
    <path d="M6 76 L6 118 M76 6 L118 6" /><path d="M12 82 L12 118 M82 12 L118 12" stroke-width="0.5"/>
    ${E(52,8,-14,20,.4)}${E(6,70,104,18,.4)}
    <circle cx="18" cy="18" r="1.6" fill="currentColor"/>
  </svg>`}function j({className:e=``}={}){return`<svg class="orn orn-divider ${e}" viewBox="0 0 240 20" fill="none" stroke="currentColor" stroke-width="0.8" stroke-linecap="round" aria-hidden="true">
    <path d="M4 10 H96 M144 10 H236"/>
    <path d="M120 3 L127 10 L120 17 L113 10 Z"/><circle cx="120" cy="10" r="1.4" fill="currentColor" stroke="none"/>
    ${E(108,10,200,11,.45)}${E(132,10,-20,11,.45)}
    <circle cx="100" cy="10" r="1" fill="currentColor" stroke="none"/><circle cx="140" cy="10" r="1" fill="currentColor" stroke="none"/>
  </svg>`}function te(e){let t=e;return()=>(t=t*16807%2147483647)/2147483647}function M({left:e=`A`,right:t=`B`,id:n=`seal`,className:r=``}={}){let i=te(7),a=[];for(let e=0;e<22;e++){let t=e/22*Math.PI*2,n=92+(i()-.5)*9+(e%5==0?5:0);a.push([100+Math.cos(t)*n,100+Math.sin(t)*n])}let o=`M${T(a[0][0])} ${T(a[0][1])}`;for(let e=0;e<22;e++){let t=a[(e-1+22)%22],n=a[e],r=a[(e+1)%22],i=a[(e+2)%22],s=[n[0]+(r[0]-t[0])/6,n[1]+(r[1]-t[1])/6],c=[r[0]-(i[0]-n[0])/6,r[1]-(i[1]-n[1])/6];o+=` C ${T(s[0])} ${T(s[1])} ${T(c[0])} ${T(c[1])} ${T(r[0])} ${T(r[1])}`}let s=``;for(let e=0;e<36;e++){let t=e/36*Math.PI*2;s+=`<circle cx="${T(100+Math.cos(t)*64)}" cy="${T(100+Math.sin(t)*64)}" r="1.5"/>`}return`<svg class="wax-seal ${r}" viewBox="0 0 200 200" aria-hidden="true">
    <defs>
      <radialGradient id="${n}-g" cx="38%" cy="32%" r="75%">
        <stop offset="0" stop-color="#c0393f"/><stop offset=".45" stop-color="#981f28"/><stop offset="1" stop-color="#5c0d14"/>
      </radialGradient>
      <radialGradient id="${n}-in" cx="50%" cy="50%" r="50%">
        <stop offset=".7" stop-color="#7a1219"/><stop offset="1" stop-color="#a3242d"/>
      </radialGradient>
      <filter id="${n}-s" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="3" stdDeviation="3.5" flood-color="#2a0508" flood-opacity=".45"/></filter>
    </defs>
    <path d="${o}" fill="url(#${n}-g)" filter="url(#${n}-s)"/>
    <circle cx="100" cy="100" r="74" fill="url(#${n}-in)"/>
    <circle cx="100" cy="100" r="74" fill="none" stroke="#d0565c" stroke-opacity=".55" stroke-width="1.2" transform="translate(-.8 -.8)"/>
    <circle cx="100" cy="100" r="74" fill="none" stroke="#3d070c" stroke-opacity=".5" stroke-width="1.2" transform="translate(.8 .8)"/>
    <g fill="#c24a50" opacity=".9">${s}</g>
    <text x="100" y="121" text-anchor="middle" font-family="'Cormorant Garamond', Georgia, serif" font-weight="600" font-style="italic" font-size="64" letter-spacing="-1" fill="#3a060b" opacity=".7" transform="translate(1.6 2.2)">${e}<tspan font-size="40" dx="1" dy="-6">&amp;</tspan><tspan dx="1" dy="6">${t}</tspan></text>
    <text x="100" y="121" text-anchor="middle" font-family="'Cormorant Garamond', Georgia, serif" font-weight="600" font-style="italic" font-size="64" letter-spacing="-1" fill="#f6c9b4" opacity=".55" transform="translate(-1 -1.2)">${e}<tspan font-size="40" dx="1" dy="-6">&amp;</tspan><tspan dx="1" dy="6">${t}</tspan></text>
    <text x="100" y="121" text-anchor="middle" font-family="'Cormorant Garamond', Georgia, serif" font-weight="600" font-style="italic" font-size="64" letter-spacing="-1" fill="#e7a88f" >${e}<tspan font-size="40" dx="1" dy="-6">&amp;</tspan><tspan dx="1" dy="6">${t}</tspan></text>
    <ellipse cx="72" cy="58" rx="26" ry="11" transform="rotate(-32 72 58)" fill="#fff" opacity=".09"/>
  </svg>`}function ne(){return`<svg viewBox="0 0 20 26" aria-hidden="true"><path d="M10 1 C 18 6 19 17 10 25 C 1 17 2 6 10 1 Z" fill="currentColor"/><path d="M10 4 Q 11 13 10 22" stroke="rgba(255,255,255,.25)" stroke-width=".6" fill="none"/></svg>`}function re({fill:e=`rgba(40,0,6,.10)`,stroke:t=`rgba(233,207,156,.11)`,w:n=150,h:r=210}={}){let i=`
    <path d="M0 -62 C 6 -50 16 -44 22 -34 C 30 -20 22 -8 12 -10 C 4 -12 4 -22 12 -22"/>
    <path d="M0 -30 C 10 -22 30 -22 38 -6 C 44 8 34 20 22 16 C 14 13 16 4 24 5"/>
    <path d="M0 -8 C 8 4 10 18 6 30 C 4 38 0 44 0 50"/>
    <path d="M4 26 C 16 28 30 38 30 52 C 30 62 20 66 14 60"/>
    <path d="M0 50 C 6 58 10 66 6 74"/>
    <path d="M14 -40 C 22 -46 30 -46 34 -40"/>`,a=(e,t,n=1)=>`<g transform="translate(${e} ${t}) scale(${n})"><g>${i}</g><g transform="scale(-1 1)">${i}</g>
      <path d="M0 -70 C 5 -64 5 -58 0 -54 C -5 -58 -5 -64 0 -70 Z"/>
      <circle cx="0" cy="-16" r="3"/></g>`,o=(e,t)=>`<g transform="translate(${e} ${t})"><path d="M0 -12 L6 0 L0 12 L-6 0 Z"/><path d="M-14 0 C -8 -4 -4 -4 0 0 C 4 -4 8 -4 14 0" fill="none"/></g>`,s=`<svg xmlns="http://www.w3.org/2000/svg" width="${n}" height="${r}" viewBox="0 0 ${n} ${r}">
    <g fill="${e}" stroke="${t}" stroke-width="1" stroke-linecap="round">
      ${a(n/2,r/2+4,.86)}
      ${a(0,4,.86)}${a(n,4,.86)}${a(0,r+4,.86)}${a(n,r+4,.86)}
    </g>
    <g fill="${t}" stroke="${t}" stroke-width=".8">${o(n/2,6)}${o(n/2,r-2)}${o(0,r/2)}${o(n,r/2)}</g>
  </svg>`;return`url("data:image/svg+xml,${encodeURIComponent(s)}")`}var ie=0,N=e=>Math.round(e*10)/10,ae=e=>()=>(e=e*16807%2147483647)/2147483647;function oe(e){return`<defs>
    <radialGradient id="${e}-red" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#5e0a12"/><stop offset=".45" stop-color="#9b1621"/><stop offset="1" stop-color="#c7323d"/></radialGradient>
    <linearGradient id="${e}-pet" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#8e1019"/><stop offset=".6" stop-color="#b8202b"/><stop offset="1" stop-color="#d9545c"/></linearGradient>
    <linearGradient id="${e}-pk" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#d98a8f"/><stop offset=".6" stop-color="#efb8b8"/><stop offset="1" stop-color="#fbe3df"/></linearGradient>
    <radialGradient id="${e}-pkc" cx="50%" cy="50%" r="55%"><stop offset="0" stop-color="#b9535b"/><stop offset=".5" stop-color="#e3a3a5"/><stop offset="1" stop-color="#f6d4d1"/></radialGradient>
    <linearGradient id="${e}-cr" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e4d3bd"/><stop offset="1" stop-color="#fbf6ee"/></linearGradient>
    <linearGradient id="${e}-leaf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8fa596"/><stop offset="1" stop-color="#5f7868"/></linearGradient>
    <linearGradient id="${e}-leaf2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a9b9a4"/><stop offset="1" stop-color="#7d917c"/></linearGradient>
    <filter id="${e}-sh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#5a1a22" flood-opacity=".22"/></filter>
  </defs>`}function P(e,t,n,r,i=`red`,a=0){let o=i===`red`?`url(#${r}-pet)`:i===`pink`?`url(#${r}-pk)`:`url(#${r}-cr)`,s=i===`red`?`url(#${r}-red)`:i===`pink`?`url(#${r}-pkc)`:`url(#${r}-cr)`,c=i===`red`?`#6e0c14`:i===`pink`?`#c27a80`:`#cdb89c`,l=``;[{n:6,rr:1,w:.62},{n:5,rr:.78,w:.6},{n:5,rr:.56,w:.62}].forEach((r,i)=>{for(let s=0;s<r.n;s++){let u=(s/r.n*360+i*23+a)%360,d=n*r.rr,f=d*r.w;l+=`<path transform="translate(${N(e)} ${N(t)}) rotate(${N(u)})" d="M0 ${N(-d*.15)} C ${N(f)} ${N(-d*.35)} ${N(f*.95)} ${N(-d*1.02)} 0 ${N(-d)} C ${N(-f*.95)} ${N(-d*1.02)} ${N(-f)} ${N(-d*.35)} 0 ${N(-d*.15)} Z" fill="${o}" stroke="${c}" stroke-opacity=".35" stroke-width="${N(n*.02)}"/>`}}),l+=`<circle cx="${N(e)}" cy="${N(t)}" r="${N(n*.4)}" fill="${s}"/>`;let u=``;for(let r=0;r<Math.PI*3.4;r+=.25){let i=n*.04+r*n*.034;u+=`${u?`L`:`M`}${N(e+Math.cos(r+a)*i)} ${N(t+Math.sin(r+a)*i*.9)} `}return l+=`<path d="${u}" fill="none" stroke="${c}" stroke-opacity=".7" stroke-width="${N(n*.03)}" stroke-linecap="round"/>`,`<g filter="url(#${r}-sh)">${l}</g>`}function F(e,t,n,r,i,a=1){let o=r*.42;return`<path transform="translate(${N(e)} ${N(t)}) rotate(${N(n)})" d="M0 0 C ${N(r*.3)} ${N(-o)} ${N(r*.8)} ${N(-o*.8)} ${N(r)} 0 C ${N(r*.8)} ${N(o*.8)} ${N(r*.3)} ${N(o)} 0 0 Z" fill="url(#${i}-leaf${a===2?2:``})"/><path transform="translate(${N(e)} ${N(t)}) rotate(${N(n)})" d="M${N(r*.05)} 0 Q ${N(r*.5)} ${N(-o*.1)} ${N(r*.92)} 0" stroke="#4f6656" stroke-opacity=".45" stroke-width="1" fill="none"/>`}function I(e,t,n,r,i){let a=`<path transform="translate(${N(e)} ${N(t)}) rotate(${N(n)})" d="M0 0 Q ${N(r*.5)} ${N(-r*.08)} ${N(r)} 0" stroke="#7d8f80" stroke-width="2" fill="none"/>`;for(let o=1;o<=7;o++){let s=o/8,c=o%2?-1:1,l=r*(.085-s*.03);a+=`<g transform="translate(${N(e)} ${N(t)}) rotate(${N(n)})"><ellipse cx="${N(r*s)}" cy="${N(c*l*.9-r*.04*Math.sin(s*Math.PI))}" rx="${N(l)}" ry="${N(l*.86)}" fill="url(#${i}-leaf2)" opacity=".95"/></g>`}return a}function L(e,t,n,r,i,a=`red`){let o=a===`red`?`url(#${i}-pet)`:`url(#${i}-pk)`;return`<g transform="translate(${N(e)} ${N(t)}) rotate(${N(n)})"><path d="M0 0 Q ${N(r*.1)} ${N(-r*.9)} ${N(r*.02)} ${N(-r*1.5)}" stroke="#6f8574" stroke-width="2" fill="none"/>
    <path d="M${N(r*.02)} ${N(-r*1.45)} C ${N(r*.45)} ${N(-r*1.6)} ${N(r*.35)} ${N(-r*2.25)} ${N(r*.02)} ${N(-r*2.35)} C ${N(-r*.32)} ${N(-r*2.25)} ${N(-r*.42)} ${N(-r*1.6)} ${N(r*.02)} ${N(-r*1.45)} Z" fill="${o}"/>
    <path d="M${N(r*.02)} ${N(-r*1.42)} l ${N(-r*.3)} ${N(-r*.25)} M${N(r*.02)} ${N(-r*1.42)} l ${N(r*.32)} ${N(-r*.22)}" stroke="#6f8574" stroke-width="2.4" stroke-linecap="round"/></g>`}function R(e,t,n,r,i){let a=ae(i),o=`<g transform="translate(${N(e)} ${N(t)}) rotate(${N(n)})" stroke="#9aa892" stroke-width="1.1" fill="#fffdf8">`;for(let e=0;e<7;e++){let e=r*(.4+a()*.6),t=(a()-.5)*r*.7;o+=`<path d="M0 0 Q ${N(e*.5)} ${N(t*.3)} ${N(e)} ${N(t)}" fill="none"/>`;for(let n=0;n<3;n++)o+=`<circle cx="${N(e+(a()-.5)*10)}" cy="${N(t+(a()-.5)*10)}" r="${N(2.4+a()*1.8)}" stroke="#e8dccb"/>`}return o+`</g>`}function z({className:e=``,variant:t=0}={}){let n=`fs${ie++}`,r=t,i=oe(n);return i+=I(150,160,-150+r*8,200,n),i+=I(170,150,30,230,n),i+=I(140,190,112,220,n),i+=I(200,200,60,180,n),i+=F(190,190,25,95,n)+F(150,205,120,90,n)+F(200,140,-40,85,n,2)+F(120,150,-120,80,n,2),i+=R(185,175,15,120,7+r)+R(160,185,95,110,11+r)+R(150,160,-100,100,3+r),i+=L(240,230,125,34,n,`red`)+L(230,120,60,30,n,`pink`)+L(110,250,170,28,n,`pink`),i+=P(205,205,62,n,`red`,10),i+=P(140,150,50,n,`pink`,40),i+=P(260,150,38,n,`cream`,70),i+=P(150,265,36,n,`red`,120),i+=P(275,260,28,n,`pink`,5),`<svg class="${e}" viewBox="40 40 360 360" aria-hidden="true">${i}</svg>`}function se(){let e=new URLSearchParams(location.search).get(`to`);return e?e.trim().slice(0,60):``}function B(){return`<svg viewBox="0 0 150 420" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id="dg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b8893f"/><stop offset=".4" stop-color="#f1d79a"/><stop offset=".7" stop-color="#c99a4a"/><stop offset="1" stop-color="#e9cf9c"/></linearGradient>
      <linearGradient id="dp" x1="0" x2="1"><stop offset="0" stop-color="#f7f1e6"/><stop offset="1" stop-color="#fdfaf4"/></linearGradient>
    </defs>
    <path d="M0 0 H150 V420 H0 Z M150 58 A98 98 0 0 0 52 156 V300 H150 Z" fill="url(#dp)" fill-rule="evenodd"/>
    <path d="M150 58 A98 98 0 0 0 52 156 V300 H150" fill="none" stroke="url(#dg)" stroke-width="1.4"/>
    <path d="M150 50 A106 106 0 0 0 44 156 V308 H150" fill="none" stroke="url(#dg)" stroke-width=".6"/>
    <path d="M150 10 H10 V410 H150" fill="none" stroke="url(#dg)" stroke-width="1"/>
    <path d="M150 16 H16 V404 H150" fill="none" stroke="url(#dg)" stroke-width=".5"/>
  </svg>
  <span class="gate__rose">${k()}</span>
  <span class="gate__sprig">${O({leaves:10,bend:16})}</span>`}var V=[[-30,-12,-6],[30,12,7],[-32,16,5],[32,-14,-5],[-28,2,4],[28,-2,-4],[0,6,0]];function ce(){let e=(a.envelope.reel||[]).filter(e=>h(e)?.m);return e.length?`<div class="dive" aria-hidden="true">${e.map((e,t)=>{let[n,r,i]=V[t%V.length];return`<figure class="dive__item ${h(e).m.alpha?`dive__item--cut`:`dive__item--print`}" style="--x:${n}vw;--y:${r}vh;--r:${i}deg">
        ${g(e,{eager:t<3,sizes:`(min-width: 600px) 340px, 62vw`,alt:``})}
      </figure>`}).join(``)}</div>
    <button class="dive__skip" type="button" tabindex="-1">Bỏ qua</button>`:`<div class="dive" aria-hidden="true"></div>
    <button class="dive__skip" type="button" tabindex="-1">Bỏ qua</button>`}function H(){let{envelope:e,couple:t,date:n}=a,r=y(n.iso,n.timeZone),i=se(),[o,s]=c(),u=M({...t.monogram,id:`env-seal`});return`
  <div class="intro" id="intro" role="dialog" aria-modal="true" aria-labelledby="intro-title">
    <div class="intro__studio" aria-hidden="true">${g(`introFlowers`,{eager:!0,sizes:`100vw`,alt:``,className:`intro__wall`})}<i class="intro__veil2"></i></div>
    <canvas class="intro__dust" aria-hidden="true"></canvas>

    <!-- editorial "magazine cover": names behind, the couple in front, dried florals in the foreground -->
    <div class="stage" aria-hidden="true">
      <span class="intro__floral intro__floral--l"></span>
      <span class="intro__floral intro__floral--r"></span>
      ${(a.envelope.cutouts||[]).filter(e=>h(e)?.m).map((e,t)=>`<div class="stage__cut stage__cut--${t}">${g(e,{eager:!0,sizes:`(min-width: 900px) 22vw, 40vw`,alt:``})}</div>`).join(``)}
    </div>
    <div class="intro__frame" aria-hidden="true"></div>
    ${ce()}

    <div class="gate-wrap">
      <div class="gate" id="env">
        <div class="gate__inner">
          <p class="gate__eyebrow">${l(e.letterEyebrow)}</p>
          <p class="gate__names"><span>${l(o.displayName)}</span><em>&amp;</em><span>${l(s.displayName)}</span></p>
          <p class="gate__date">${l(r.dotted)}</p>
        </div>
        ${h(`coupleCutout`)?.m?`<div class="gate__popup" aria-hidden="true">${g(`coupleCutout`,{eager:!0,sizes:`(min-width: 600px) 260px, 56vw`,alt:``})}</div>`:``}
        <div class="gate__door gate__door--l">${B()}</div>
        <div class="gate__door gate__door--r">${B()}</div>
        <div class="gate__ribbon" aria-hidden="true"><i></i><i></i></div>
        <button class="gate__seal" id="env-seal-btn" type="button" tabindex="-1" aria-label="${l(e.button)}">${u}</button>
        ${h(`stageRight`)?.m?`<div class="gate__couple" aria-hidden="true">${g(`stageRight`,{eager:!0,sizes:`(min-width: 900px) 180px, 34vw`,alt:``})}</div>`:``}
        <span class="gate__flora gate__flora--tl" aria-hidden="true">${z()}</span>
        <span class="gate__flora gate__flora--br" aria-hidden="true">${z({variant:1})}</span>
      </div>
    </div>

    <div class="intro__inner">
      <div class="intro__top">
        <p class="intro__greet" id="intro-title">${l(e.greeting)}</p>
        <p class="intro__guest">${l(e.guestPrefix)} <span>${l(i||e.defaultGuest)}</span></p>
      </div>
      <div class="intro__bottom">
        <button class="btn-gold intro__open" id="env-open" type="button"><span>${l(e.button)}</span></button>
      </div>
    </div>
  </div>`}var U=[`#f4b6c2`,`#fbd3dc`,`#ffffff`,`#e8c7ee`,`#f7c9b6`];function W(e){let t=u(`.intro__dust`,e);if(!t||f())return()=>{};let n=t.getContext(`2d`),r,i,a,o=Math.min(2,window.devicePixelRatio||1),s=()=>{r=t.width=innerWidth*o,i=t.height=innerHeight*o};s(),addEventListener(`resize`,s);let c=innerWidth<600?9:14,l=Array.from({length:c},()=>({x:Math.random(),y:Math.random()*1.1-.1,s:(4+Math.random()*6)*o,v:6e-4+Math.random()*9e-4,rot:Math.random()*6.28,vr:(Math.random()-.5)*.03,ph:Math.random()*6.28,col:U[Math.random()*U.length|0],flip:Math.random()*6.28})),d=e=>{n.clearRect(0,0,r,i);for(let t of l){t.y+=t.v,t.rot+=t.vr,t.y>1.05&&(t.y=-.05,t.x=Math.random());let a=(t.x+Math.sin(e*6e-4+t.ph)*.05)*r,o=t.y*i,s=Math.cos(e*.002+t.flip);n.save(),n.translate(a,o),n.rotate(t.rot),n.scale(Math.max(.25,Math.abs(s)),1),n.globalAlpha=.7,n.fillStyle=t.col,n.beginPath(),n.moveTo(0,-t.s),n.bezierCurveTo(t.s*.9,-t.s*.6,t.s*.7,t.s*.7,0,t.s),n.bezierCurveTo(-t.s*.7,t.s*.7,-t.s*.9,-t.s*.6,0,-t.s),n.fill(),n.restore()}a=requestAnimationFrame(d)};return a=requestAnimationFrame(d),()=>{cancelAnimationFrame(a),removeEventListener(`resize`,s)}}function G({onOpen:e}){let t=u(`#intro`);if(!t)return e?.();let n=u(`#env`),r=!1;if(location.hash&&location.hash.length>1){t.remove(),e?.({skipped:!0});return}document.documentElement.classList.add(`is-locked`);let i=W(t);requestAnimationFrame(()=>t.classList.add(`is-ready`));let a=u(`.dive`,t),o=a?[...a.querySelectorAll(`.dive__item`)]:[],s=u(`.dive__skip`,t),c=[],l=(e,t)=>c.push(setTimeout(t,e)),d=!1,p=()=>{d||(d=!0,c.forEach(clearTimeout),t.classList.add(`is-leaving`),document.documentElement.classList.remove(`is-locked`),e?.({phase:`reveal`}),setTimeout(()=>{i(),t.remove()},f()?400:1300))};if(!f()&&matchMedia(`(hover: hover)`).matches){let e=[...t.querySelectorAll(`[data-depth]`)];t.addEventListener(`pointermove`,t=>{let n=t.clientX/innerWidth-.5,r=t.clientY/innerHeight-.5;e.forEach(e=>e.style.setProperty(`--px`,`${(-n*26*e.dataset.depth).toFixed(1)}px`)||e.style.setProperty(`--py`,`${(-r*16*e.dataset.depth).toFixed(1)}px`))})}let m=()=>{if(r)return;r=!0,e?.({phase:`start`});let i=f();if(t.classList.add(`is-opening`),l(0,()=>n.classList.add(`is-unsealed`)),l(i?0:650,()=>n.classList.add(`is-flap-open`)),i)return l(350,p);let a=2300,c=o[0]?.classList.contains(`dive__item--decor`)?260:560,u=o.length?1500+(o.length-1)*c+2300:2300;t.style.setProperty(`--dive`,`${u+600}ms`),l(a,()=>{t.classList.add(`is-diving`),s&&(s.tabIndex=0)}),o.forEach((e,t)=>l(3800+t*c,()=>e.classList.add(`is-go`))),l(a+u-300,p),s?.addEventListener(`click`,p)};u(`#env-open`).addEventListener(`click`,m),u(`#env-seal-btn`).addEventListener(`click`,m),u(`#env-open`).focus({preventScroll:!0})}function le(){let{cover:e,date:t}=a,n=y(t.iso,t.timeZone),[r,i]=c();return`
  <section class="cover cover--ed" id="cover" aria-label="${l(r.displayName)} &amp; ${l(i.displayName)}">
    <div class="cover__stage" data-cover-zoom>
      ${g(e.image,{eager:!0,sizes:`100vw`,className:`cover__img`})}
      <h1 class="cover__mast">
        <span class="cover__eyebrow">${l(e.eyebrow)}</span>
        <span class="cover__line cover__line--a"><span>${l(r.displayName)}</span></span>
        <span class="cover__line cover__line--amp" aria-hidden="true"><span>&amp;</span></span>
        <span class="sr-only">và</span>
        <span class="cover__line cover__line--b"><span>${l(i.displayName)}</span></span>
      </h1>
      ${g(`heroCut`,{eager:!0,sizes:`100vw`,className:`cover__cut`,alt:``})}
    </div>
    <div class="cover__foot">
      <p class="cover__date"><span class="cover__date-num">${l(n.dotted)}</span><span class="cover__date-wd">${l(n.weekday)} · ${l(n.time)}</span></p>
      <p class="cover__msg">${l(e.message)}</p>
    </div>
    <a class="cover__scroll" href="#invitation" aria-label="Cuộn xuống"><i aria-hidden="true"></i></a>
  </section>`}function ue(){let e=document.getElementById(`cover`);if(!e||window.matchMedia(`(prefers-reduced-motion: reduce)`).matches)return;let t=!1,n=()=>{t=!1;let n=Math.min(1,Math.max(0,window.scrollY/(e.offsetHeight||1)));e.style.setProperty(`--z`,n.toFixed(4))};window.addEventListener(`scroll`,()=>{t||(t=!0,requestAnimationFrame(n))},{passive:!0}),n()}var de=e=>e.mapUrl||`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(e.address)}`;function fe(e){let t=new Date(e.datetime),n=new Date(t.getTime()+108e5),r=e=>e.toISOString().replace(/[-:]/g,``).replace(/\.\d{3}/,``),[i,a]=c(),o=[`BEGIN:VCALENDAR`,`VERSION:2.0`,`PRODID:-//wedding//vi`,`BEGIN:VEVENT`,`UID:${r(t)}-wedding`,`DTSTAMP:${r(new Date)}`,`DTSTART:${r(t)}`,`DTEND:${r(n)}`,`SUMMARY:${e.name} ${i.displayName} & ${a.displayName}`,`LOCATION:${e.venue}\\, ${e.address.replace(/,/g,`\\,`)}`,`END:VEVENT`,`END:VCALENDAR`];return`data:text/calendar;charset=utf-8,${encodeURIComponent(o.join(`\r
`))}`}function pe(){let e=u(`#countdown`);if(!e)return;let t=new Date(a.date.iso).getTime(),n=d(`.cd__num`,e),r=u(`.countdown__done`,e),i=[],o=()=>{let a=t-Date.now();if(a<=0){u(`.countdown__units`,e).hidden=!0,r.hidden=!1,r.textContent=a>-864e5?`Hôm nay là ngày vui của chúng mình!`:`Chúng mình đã về chung một nhà. Cảm ơn bạn!`;return}let s=Math.floor(a/1e3),c=[Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),s%60];c.forEach((e,t)=>{if(e===i[t])return;let r=n[t];r.textContent=String(e).padStart(2,`0`),i.length&&(r.classList.remove(`is-tick`),r.offsetWidth,r.classList.add(`is-tick`))}),i=c,setTimeout(o,1e3-Date.now()%1e3)};o()}function me(){let{events:e,date:t}=a,n=e[0],r=y(n.datetime||t.iso,t.timeZone);return`
    <div class="event-info" data-reveal>
      <p class="card-invite__eyebrow">${l(n.name)}</p>
      <div class="bigdate" aria-label="${l(r.weekday)}, ngày ${l(r.day)} tháng ${l(r.month)} năm ${l(r.year)}">
        <span class="bigdate__side">${l(r.weekday)}</span>
        <span class="bigdate__day">${l(r.day)}</span>
        <span class="bigdate__side">Tháng ${l(r.month)}<br/>${l(r.year)}</span>
      </div>
      <p class="card-invite__time">${l(n.timeNote||r.time)}</p>
      <p class="card-invite__lunar">${l(t.lunar)}</p>
      <p class="card-invite__venue">${l(n.venue)}</p>
      <p class="card-invite__addr">${l(n.address)}</p>
      <div class="card-invite__actions">
        <a class="btn-vintage btn-vintage--sm" href="${l(de(n))}" target="_blank" rel="noopener"><span>Xem bản đồ</span></a>
        <a class="btn-ghost" href="${fe(n)}" download="dam-cuoi.ics"><span>Thêm vào lịch</span></a>
      </div>
    </div>`}function he(){return`
    <div class="countdown" id="countdown" data-reveal aria-label="Đếm ngược đến ngày cưới">
      <p class="countdown__label">Đếm ngược đến ngày chung đôi</p>
      <div class="countdown__units" role="timer" aria-live="off">
        ${[`Ngày`,`Giờ`,`Phút`,`Giây`].map((e,t)=>`<div class="cd"><span class="cd__num" data-u="${t}">00</span><span class="cd__lbl">${e}</span></div>`).join(`<span class="cd__sep" aria-hidden="true"></span>`)}
      </div>
      <p class="countdown__done" hidden></p>
    </div>`}function K(e,t){return`<div class="person person--${t}">
    <div class="cameo">${g(e.photo,{sizes:`(min-width: 768px) 180px, 34vw`,className:`cameo__img`})}</div>
    <p class="person__name">${l(e.fullName)}</p>
  </div>`}function ge(){let{invitation:e,couple:t,date:n}=a;y(n.iso,n.timeZone);let r=t.order!==`groom-first`;return`
  <section class="chapter invitation" id="invitation" aria-labelledby="t-invitation">
    ${S(`invitation`,`Thư mời`,`Thông tin lễ cưới`)}
    ${h(e.image||`couple`)?.m?`<figure class="invite-photo" data-reveal="mask">${g(e.image||`couple`,{sizes:`(min-width: 600px) 380px, 74vw`})}</figure>`:``}
    <article class="letter ${h(e.image||`couple`)?.m?`letter--with-photo`:``}" data-reveal>
      <span class="letter__corner letter__corner--tl">${A()}</span>
      <span class="letter__corner letter__corner--tr">${A()}</span>
      <span class="letter__corner letter__corner--bl">${A()}</span>
      <span class="letter__corner letter__corner--br">${A()}</span>
      <div class="letter__rose" aria-hidden="true">${k()}</div>


      <div class="letter__head letter__head--first" data-reveal>
        <p class="letter__eyebrow">${l(e.eyebrow)}</p>
        <h3 class="letter__title">${l(e.heading)}</h3>
        <p class="letter__intro">${l(e.intro)}</p>
      </div>

      <div class="couple" data-reveal data-stagger>
        ${r?K(t.bride,`bride`):K(t.groom,`groom`)}
        <span class="couple__amp" aria-hidden="true">&amp;</span>
        ${r?K(t.groom,`groom`):K(t.bride,`bride`)}
      </div>

      <div class="letter__div">${j()}</div>
      <p class="letter__body" data-reveal>${l(e.body)}</p>
      ${me()}
      <div class="letter__div">${j()}</div>
      <p class="letter__closing" data-reveal>${l(e.closing)}</p>
      <div class="signature" data-reveal>
        <span class="signature__text">${l(t.signature)}</span>
        <svg class="signature__flourish" viewBox="0 0 260 30" fill="none" aria-hidden="true">
          <path d="M6 18 C 40 30 70 4 110 14 S 170 28 200 12 C 215 4 236 6 254 16" pathLength="1"/>
        </svg>
      </div>
    </article>
    <div id="details">${he()}</div>
  </section>`}function _e(){if(a.showStory===!1||!a.story?.length)return``;let e=a.story.map((e,t)=>`
    <li class="moment ${t%2?`moment--flip`:``}">
      <span class="moment__node" aria-hidden="true"></span>
      <figure class="moment__media" data-reveal="mask">
        ${g(e.image,{sizes:`(min-width: 900px) 40vw, 86vw`,className:`moment__img`})}
      </figure>
      <div class="moment__text" data-reveal data-stagger>
        <span class="moment__no" aria-hidden="true">${String(t+1).padStart(2,`0`)}</span>
        <p class="moment__date">${l(e.date)}</p>
        <h3 class="moment__title">${b(e.title)}</h3>
        <p class="moment__sub">${l(e.subtitle)}</p>
        <p class="moment__body">${l(e.text)}</p>
      </div>
    </li>`).join(``);return`
  <section class="chapter story" id="story" aria-labelledby="t-story">
    ${S(`story`,`Chuyện tình`,`Câu chuyện của chúng mình`)}
    <ol class="timeline" data-progress>
      <span class="timeline__line" aria-hidden="true"><i></i></span>
      ${e}
    </ol>
  </section>`}var q=[];function J(e,t,n=``){let r=q.push(e)-1;return`<figure class="shot ${n}" data-reveal="mask">
    <button class="shot__btn" type="button" data-lb="${r}" aria-label="Xem ảnh lớn ${r+1}">
      ${g(e,{sizes:t,className:`shot__img`})}
    </button>
  </figure>`}function ve(e){switch(e.type){case`bleed`:return`<div class="g-bleed ${e.captionPos===`above`?`g-bleed--above`:`g-bleed--over`}${e.flip?` g-bleed--flip`:``}">${e.caption?`<p class="g-bleed__cap" data-reveal>${l(e.caption)}</p>`:``}${J(e.image,`(min-width: 900px) 50vw, 100vw`,`g-bleed__shot`)}</div>`;case`feature`:return`<div class="g-feature">${J(e.image,`100vw`)}${e.caption?`<p class="g-caption" data-reveal>${l(e.caption)}</p>`:``}</div>`;case`pair`:return`<div class="g-pair">${J(e.images[0],`(min-width: 900px) 55vw, 62vw`,`g-pair__a`)}${J(e.images[1],`(min-width: 900px) 38vw, 46vw`,`g-pair__b`)}${e.note?`<p class="g-note" data-reveal>${l(e.note)}</p>`:``}</div>`;case`portrait`:return`<div class="g-portrait">${J(e.image,`(min-width: 900px) 46vw, 88vw`)}<p class="g-annot" data-reveal>${l(e.note||``)}</p></div>`;case`strip`:{let t=`<div class="g-strip" tabindex="0" aria-label="Dải ảnh — vuốt ngang để xem">${e.images.map(e=>J(e,`(min-width: 900px) 26vw, 64vw`)).join(``)}</div>
        <p class="g-swipe" aria-hidden="true">Vuốt để xem thêm <i></i></p>`;return e.tone===`red`?`<div class="g-band on-red">${e.title?`<p class="g-band__title" data-reveal>${l(e.title)}</p>`:``}${t}</div>`:t}default:return`<div class="g-masonry">${(e.images||[]).map(e=>J(e,`(min-width: 900px) 30vw, 46vw`)).join(``)}</div>`}}function Y(){q=[];let e=a.gallery.map(ve).join(``);return`
  <section class="chapter gallery" id="gallery" aria-labelledby="t-gallery">
    ${S(`gallery`,`Album ảnh cưới`,`Vài khoảnh khắc của chúng mình`)}
    <div class="gallery__body">${e}</div>
  </section>
  <div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Xem ảnh" hidden>
    <div class="lb__bg"></div>
    <figure class="lb__stage"><img class="lb__img" alt="" /></figure>
    <p class="lb__count" aria-live="polite"></p>
    <button class="lb__btn lb__close" type="button" aria-label="Đóng (Esc)"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg></button>
    <button class="lb__btn lb__prev" type="button" aria-label="Ảnh trước"><svg viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8"/></svg></button>
    <button class="lb__btn lb__next" type="button" aria-label="Ảnh sau"><svg viewBox="0 0 24 24"><path d="M9 4l8 8-8 8"/></svg></button>
  </div>`}function ye(){let e=u(`#lb`);if(!e)return;let t=u(`.lb__img`,e),n=u(`.lb__stage`,e),r=u(`.lb__count`,e),i=0,a=null,o=!1,s=f(),c=e=>{i=(e+q.length)%q.length;let n=_(q[i]);n&&(t.src=n.src,t.srcset=n.srcset,t.sizes=`100vw`,t.alt=n.alt,t.width=n.w,t.height=n.h,r.textContent=`${String(i+1).padStart(2,`0`)} / ${String(q.length).padStart(2,`0`)}`,[i-1,i+1].forEach(e=>{let t=_(q[(e+q.length)%q.length]);t&&(new Image().src=t.src)}))},l=e=>{if(s||!e||!t.animate)return;let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();if(!r.width)return;let i=n.left+n.width/2-(r.left+r.width/2),a=n.top+n.height/2-(r.top+r.height/2),o=Math.max(n.width/r.width,n.height/r.height);t.animate([{transform:`translate(${i}px, ${a}px) scale(${o})`,opacity:.6},{transform:`none`,opacity:1}],{duration:520,easing:`cubic-bezier(.2,.7,.1,1)`})},p=(t,n)=>{a=document.activeElement,c(t),e.hidden=!1,document.documentElement.classList.add(`is-locked`),requestAnimationFrame(()=>{e.classList.add(`is-open`),l(n)}),u(`.lb__close`,e).focus({preventScroll:!0})},m=()=>{e.classList.remove(`is-open`),document.documentElement.classList.remove(`is-locked`),setTimeout(()=>e.hidden=!0,s?0:350),a?.focus({preventScroll:!0})},h=e=>{if(!o){if(s||!t.animate)return c(i+e);o=!0,t.animate([{transform:`none`,opacity:1},{transform:`translateX(${-e*40}px)`,opacity:0}],{duration:200,easing:`ease-in`}).onfinish=()=>{c(i+e),t.animate([{transform:`translateX(${e*40}px)`,opacity:0},{transform:`none`,opacity:1}],{duration:320,easing:`cubic-bezier(.2,.7,.1,1)`}).onfinish=()=>o=!1}}};document.addEventListener(`click`,e=>{let t=e.target.closest(`[data-lb]`);t&&p(+t.dataset.lb,t.querySelector(`img`))}),u(`.lb__close`,e).addEventListener(`click`,m),u(`.lb__bg`,e).addEventListener(`click`,m),u(`.lb__prev`,e).addEventListener(`click`,()=>h(-1)),u(`.lb__next`,e).addEventListener(`click`,()=>h(1)),n.addEventListener(`click`,e=>e.target===n&&m()),document.addEventListener(`keydown`,t=>{if(!e.hidden){if(t.key===`Escape`)m();else if(t.key===`ArrowRight`)h(1);else if(t.key===`ArrowLeft`)h(-1);else if(t.key===`Tab`){let n=d(`button`,e),r=n.indexOf(document.activeElement);t.preventDefault(),n[(r+(t.shiftKey?-1:1)+n.length)%n.length].focus()}}});let g=null,v=0,y=0;n.addEventListener(`pointerdown`,e=>{g=e.clientX,v=e.clientY,y=0}),n.addEventListener(`pointermove`,e=>{g===null||o||(y=e.clientX-g,Math.abs(y)>Math.abs(e.clientY-v)&&(t.style.transform=`translateX(${y*.6}px)`))});let b=e=>{if(g===null)return;let n=e.clientY-v;t.style.transform=``,Math.abs(y)>50&&Math.abs(y)>Math.abs(n)?h(y<0?1:-1):n>90&&Math.abs(n)>Math.abs(y)&&m(),g=null};n.addEventListener(`pointerup`,b),n.addEventListener(`pointercancel`,b)}function be(){let e=a.schedule.map((e,t)=>`<li class="sched">
        <span class="sched__no" aria-hidden="true">${x(t+1)}</span>
        <span class="sched__dot" aria-hidden="true"></span>
        <time class="sched__time">${l(e.time)}</time>
        <div class="sched__text"><p class="sched__title">${l(e.title)}</p>${e.note?`<p class="sched__note">${l(e.note)}</p>`:``}</div>
      </li>`).join(``);return`
  <section class="chapter schedule on-red" id="schedule" aria-labelledby="t-schedule">
    ${S(`schedule`,`Lịch trình`,a.scheduleSubtitle||``)}
    <ol class="sched-list" style="--n:${a.schedule.length}" data-reveal data-stagger>${e}</ol>
  </section>`}async function xe(e){let t=a.rsvp,n={...e,submittedAt:new Date().toISOString(),invitedAs:new URLSearchParams(location.search).get(`to`)||``,edition:`27-12`};if(t.provider===`endpoint`&&t.endpoint){let e=new AbortController,r=setTimeout(()=>e.abort(),15e3);try{let r=await fetch(t.endpoint,{method:`POST`,body:new URLSearchParams(n),headers:{Accept:`application/json`},signal:e.signal});if(!r.ok)throw Error(`HTTP ${r.status}`);return{ok:!0}}finally{clearTimeout(r)}}await new Promise(e=>setTimeout(e,1200));try{let e=JSON.parse(localStorage.getItem(`rsvp-demo`)||`[]`);e.push(n),localStorage.setItem(`rsvp-demo`,JSON.stringify(e))}catch{}return{ok:!0,demo:!0}}function Se(){let e=a.rsvp;if(!e.enabled)return``;let t=new URLSearchParams(location.search).get(`to`)||``;return`
  <section class="chapter rsvp" id="rsvp" aria-labelledby="t-rsvp">
    ${S(`rsvp`,`Xác nhận tham dự`,`Để gia đình đón tiếp chu đáo nhất`)}
    <div class="rsvp__card" data-reveal>
      <span class="rsvp__corner rsvp__corner--tl">${A()}</span>
      <span class="rsvp__corner rsvp__corner--br">${A()}</span>
      <p class="rsvp__lead"><em>${l(e.deadline)}</em></p>

      <form class="form" id="rsvp-form" novalidate>
        <div class="field">
          <label for="f-name">Họ và tên</label>
          <input id="f-name" name="name" type="text" autocomplete="name" required maxlength="80" value="${l(t)}" placeholder="Tên của bạn" />
          <p class="field__err" id="e-name" aria-live="polite"></p>
        </div>

        <fieldset class="field choice">
          <legend>Bạn sẽ đến chung vui chứ?</legend>
          <div class="choice__row">
            <label class="choice__opt"><input type="radio" name="attending" value="yes" checked /><span><i aria-hidden="true"></i>Mình sẽ đến</span></label>
            <label class="choice__opt"><input type="radio" name="attending" value="no" /><span><i aria-hidden="true"></i>Tiếc quá, mình bận</span></label>
          </div>
        </fieldset>

        <div class="field stepper-field" id="guests-field">
          <label id="l-guests">Số người tham dự</label>
          <div class="stepper" role="group" aria-labelledby="l-guests">
            <button type="button" class="stepper__btn" data-step="-1" aria-label="Bớt một người">−</button>
            <output class="stepper__val" id="f-guests" aria-live="polite">1</output>
            <button type="button" class="stepper__btn" data-step="1" aria-label="Thêm một người">+</button>
          </div>
        </div>

        <details class="field wish">
          <summary>+ Gửi kèm lời chúc <span class="opt">(tuỳ chọn)</span></summary>
          <label class="sr-only" for="f-msg">Lời chúc dành cho cô dâu chú rể</label>
          <textarea id="f-msg" name="message" rows="3" maxlength="600" placeholder="Viết đôi dòng gửi chúng mình…"></textarea>
        </details>

        <input class="hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" />

        <p class="form__error" id="rsvp-error" role="alert" hidden></p>
        <button class="btn-vintage btn-vintage--fill form__submit" type="submit">
          <span class="form__submit-label">Gửi xác nhận</span>
          <span class="form__spinner" aria-hidden="true"></span>
        </button>
      </form>

      <div class="rsvp__done" id="rsvp-done" hidden tabindex="-1">
        <div class="rsvp__stamp">${M({...a.couple.monogram,id:`rsvp-seal`})}</div>
        <h3 class="rsvp__done-title"></h3>
        <p class="rsvp__done-text"></p>
        <button class="btn-ghost" type="button" id="rsvp-again"><span>Gửi lại phản hồi khác</span></button>
      </div>
    </div>
  </section>`}function Ce(){let e=u(`#rsvp-form`);if(!e)return;let t=a.rsvp.maxGuests||6,n=u(`#f-guests`),r=u(`#guests-field`),i=u(`#rsvp-error`),o=u(`#rsvp-done`),s=1;e.addEventListener(`click`,e=>{let r=e.target.closest(`[data-step]`);r&&(s=Math.min(t,Math.max(1,s+ +r.dataset.step)),n.textContent=s)}),e.addEventListener(`change`,e=>{e.target.name===`attending`&&r.classList.toggle(`is-off`,e.target.value===`no`)});let c=(e,t)=>{u(`#e-${e}`).textContent=t,u(`#f-${e}`).setAttribute(`aria-invalid`,t?`true`:`false`)};e.addEventListener(`submit`,async t=>{t.preventDefault();let n=new FormData(e);if(n.get(`website`))return;let r=String(n.get(`name`)||``).trim(),a=!1;if(c(`name`,``),r.length<2&&(c(`name`,`Bạn vui lòng cho chúng mình biết tên nhé.`),a=!0),a){e.querySelector(`[aria-invalid="true"]`)?.focus();return}let l=n.get(`attending`),d={name:r,phone:``,attending:l,guests:l===`yes`?s:0,message:String(n.get(`message`)||``).trim()};e.classList.add(`is-loading`),e.setAttribute(`aria-busy`,`true`),i.hidden=!0;try{await xe(d),u(`.rsvp__done-title`,o).textContent=l===`yes`?`Cảm ơn ${r}!`:`Cảm ơn ${r} đã báo tin`,u(`.rsvp__done-text`,o).textContent=l===`yes`?`Chúng mình đã nhận được xác nhận của bạn (${s} người). Hẹn gặp bạn trong ngày vui nhé!`:`Tiếc vì không được gặp bạn, nhưng lời chúc của bạn đã đến với chúng mình. Cảm ơn bạn rất nhiều!`,e.hidden=!0,o.hidden=!1,requestAnimationFrame(()=>o.classList.add(`is-in`)),o.focus({preventScroll:!0})}catch{i.textContent=`Không gửi được phản hồi — có thể do kết nối mạng. Bạn vui lòng thử lại nhé.`,i.hidden=!1}finally{e.classList.remove(`is-loading`),e.removeAttribute(`aria-busy`)}}),u(`#rsvp-again`).addEventListener(`click`,()=>{o.hidden=!0,o.classList.remove(`is-in`),e.hidden=!1,e.reset(),s=1,n.textContent=1,r.classList.remove(`is-off`),u(`#f-name`).focus()}),d(`input, textarea`,e).forEach(e=>e.addEventListener(`input`,()=>e.removeAttribute(`aria-invalid`)))}function X(e){return e.vietQr?.bankId?`<span class="ph is-loaded"><img src="${l(`https://img.vietqr.io/image/${encodeURIComponent(e.vietQr.bankId)}-${encodeURIComponent(e.number)}-qr_only.png?accountName=${encodeURIComponent(e.owner)}`)}" alt="Mã QR chuyển khoản ${l(e.bank)}" loading="lazy" width="360" height="360"/></span>`:e.qr&&h(e.qr)?.m?g(e.qr,{sizes:`200px`}):``}var we=e=>e.length===10?e.replace(/^(\d{4})(\d{3})(\d{3})$/,`$1 $2 $3`):e.replace(/(\d{4})(?=\d)/g,`$1 `);function Te(){let e=a.gift,t=(e.accounts||[]).filter(e=>e.number);if(!e.enabled||!t.length)return``;let n=t.map((e,t)=>`
    <article class="giftcard" data-reveal>
      <p class="giftcard__label">${l(e.label)}</p>
      ${X(e)?`<div class="stamp"><div class="stamp__inner">${X(e)}</div></div>`:``}
      <dl class="giftcard__info">
        <div><dt>Ngân hàng</dt><dd>${l(e.bank)}</dd></div>
        <div><dt>Chủ tài khoản</dt><dd>${l(e.owner)}</dd></div>
        <div><dt>Số tài khoản</dt><dd class="giftcard__num">${l(we(e.number))}</dd></div>
      </dl>
      <button class="btn-ghost giftcard__copy" type="button" data-copy="${l(e.number.replace(/\s/g,``))}" aria-label="Sao chép số tài khoản ${l(e.bank)}">
        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="1"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>
        <span>Sao chép số tài khoản</span>
      </button>
    </article>`).join(``);return`
  <section class="chapter gift on-red" id="gift" aria-labelledby="t-gift">
    ${S(`gift`,`Hộp mừng cưới`,`Gửi lời chúc từ xa`)}
    <p class="gift__intro" data-reveal>${l(e.intro)}</p>
    <div class="gift__reveal" data-reveal>
      <button class="gift__toggle btn-ghost" type="button" aria-expanded="false" aria-controls="gift-cards">
        <span>Mở hộp mừng cưới</span>
      </button>
    </div>
    <div class="gift__cards" id="gift-cards" hidden>${n}</div>
  </section>`}function Ee(){document.addEventListener(`click`,async e=>{let t=e.target.closest(`[data-copy]`);if(t){let e=await w(t.dataset.copy);C(e?`Đã sao chép số tài khoản`:`Không sao chép được, bạn vui lòng chép thủ công nhé`),e&&(t.classList.add(`is-done`),setTimeout(()=>t.classList.remove(`is-done`),1600))}let n=e.target.closest(`.gift__toggle`);if(n){let e=document.getElementById(`gift-cards`),t=n.getAttribute(`aria-expanded`)!==`true`;n.setAttribute(`aria-expanded`,String(t)),n.querySelector(`span`).textContent=t?`Thu gọn`:`Mở hộp mừng cưới`,e.hidden=!t,t?(requestAnimationFrame(()=>e.classList.add(`is-open`)),e.querySelectorAll(`[data-reveal]`).forEach((e,t)=>setTimeout(()=>e.classList.add(`is-in`),80+t*140))):e.classList.remove(`is-open`)}})}var Z=12;function De(){let e=new URLSearchParams(location.search).get(`to`);return e?e.trim().slice(0,60):``}function Oe(e){if(!e)return``;let t=Math.max(0,(Date.now()-e)/1e3);return t<60?`vừa xong`:t<3600?`${Math.floor(t/60)} phút trước`:t<86400?`${Math.floor(t/3600)} giờ trước`:t<2592e3?`${Math.floor(t/86400)} ngày trước`:new Date(e).toLocaleDateString(`vi-VN`)}var ke=(e,t=!1)=>`
  <figure class="wish${t?` is-fresh`:``}">
    <blockquote class="wish__msg">${l(e.msg)}</blockquote>
    <figcaption class="wish__who"><span class="wish__name">${l(e.name)}</span><span class="wish__time">${l(Oe(e.t))}</span></figcaption>
  </figure>`;function Ae(){let e=a.wishes;return!e?.enabled||!e.endpoint?``:`
  <section class="chapter wishes" id="wishes" aria-labelledby="t-wishes">
    ${S(`wishes`,`Lời chúc`,`Gửi đôi lời đến cô dâu chú rể`)}
    <form class="wishes__form" id="wish-form" data-reveal novalidate>
      <div class="field">
        <label for="w-name">Tên của bạn</label>
        <input id="w-name" name="name" type="text" maxlength="60" autocomplete="name" required value="${l(De())}" placeholder="Ví dụ: Anh Tuấn" />
      </div>
      <div class="field">
        <label for="w-msg">Lời chúc</label>
        <textarea id="w-msg" name="msg" rows="3" maxlength="500" required placeholder="Chúc hai bạn trăm năm hạnh phúc…"></textarea>
      </div>
      <input class="hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" />
      <button class="btn-vintage btn-vintage--fill wishes__send" type="submit"><span>Gửi lời chúc</span></button>
    </form>
    <p class="wishes__count" id="wish-count" aria-live="polite"></p>
    <div class="wishes__list" id="wish-list" aria-live="polite"><p class="wishes__empty">Đang tải lời chúc…</p></div>
    <button class="btn-ghost wishes__more" id="wish-more" type="button" hidden><span>Xem thêm lời chúc</span></button>
  </section>`}function je(){let e=u(`#wish-form`);if(!e)return;let t=a.wishes.endpoint,n=u(`#wish-list`),r=u(`#wish-more`),i=u(`#wish-count`),o=[],s=Z,c=(e=!1)=>{o.length?(n.innerHTML=o.slice(0,s).map((t,n)=>ke(t,e&&n===0)).join(``),i.textContent=`${o.length} lời chúc`,r.hidden=o.length<=s):(n.innerHTML=`<p class="wishes__empty">Hãy là người đầu tiên gửi lời chúc nhé!</p>`,i.textContent=``,r.hidden=!0)},l=async()=>{try{let e=await(await fetch(`${t}?t=${Date.now()}`)).json();o=Array.isArray(e.list)?e.list:[],c()}catch{n.innerHTML=`<p class="wishes__empty">Chưa tải được lời chúc, bạn thử tải lại trang nhé.</p>`}};r.addEventListener(`click`,()=>{s+=Z,c()}),e.addEventListener(`submit`,async n=>{n.preventDefault();let r=new FormData(e);if(r.get(`website`))return;let i=String(r.get(`name`)||``).trim(),a=String(r.get(`msg`)||``).trim();if(!i)return C(`Bạn nhập tên giúp chúng mình nhé`),u(`#w-name`).focus();if(a.length<2)return C(`Bạn viết đôi lời chúc nhé`),u(`#w-msg`).focus();let s=e.querySelector(`button[type=submit]`);s.disabled=!0,s.querySelector(`span`).textContent=`Đang gửi…`;try{await fetch(t,{method:`POST`,body:JSON.stringify({name:i,msg:a}),headers:{"Content-Type":`text/plain;charset=utf-8`}}),o.unshift({name:i,msg:a,t:Date.now()}),c(!0),e.querySelector(`#w-msg`).value=``,C(`Cảm ơn bạn! Lời chúc đã được gửi 💕`)}catch{C(`Gửi chưa được, bạn thử lại sau ít phút nhé`)}finally{s.disabled=!1,s.querySelector(`span`).textContent=`Gửi lời chúc`}});let d=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(d.disconnect(),l())},{rootMargin:`600px 0px`});d.observe(e.closest(`section`))}function Me(){let{finale:e,couple:t,date:n}=a,r=y(n.iso,n.timeZone),[i,o]=c(),s=Array.from({length:9},(e,t)=>`<span class="petal" style="--x:${t*37%100}%;--d:${9+t%4*2.5}s;--delay:${-t*1.7}s;--s:${.6+t%3*.25}">${ne()}</span>`).join(``);return`
  <section class="finale" id="finale" aria-label="Lời cảm ơn">
    <div class="finale__media">
      ${g(e.image,{sizes:`100vw`,className:`finale__img`})}
      <div class="finale__shade" aria-hidden="true"></div>
      <div class="grain" aria-hidden="true"></div>
    </div>
    <div class="finale__petals" aria-hidden="true">${s}</div>
    <div class="finale__content" data-reveal>
      <p class="finale__msg">${b(e.message)}</p>
      <div class="finale__div">${j()}</div>
      <p class="finale__names">${l(i.displayName)} <em>&amp;</em> ${l(o.displayName)}</p>
      <p class="finale__date">${l(r.dotted)}</p>
      <div class="finale__seal">${M({...t.monogram,id:`fin-seal`})}</div>
      <p class="finale__closing">${l(e.closing)}</p>
    </div>
  </section>
  <footer class="footer"><p>Made with love · ${l(t.signature)} · ${l(r.year)}</p></footer>`}function Ne(){let{nav:e,couple:t,date:n,events:r,music:i}=a,o=y(n.iso,n.timeZone),s=e.filter(e=>document.getElementById(e.id)).map((e,t)=>`<li style="--i:${t}"><a href="#${l(e.id)}" data-nav><span class="menu__no">${x(t+1)}</span>${l(e.label)}</a></li>`).join(``);return`
  <button class="menu-btn" id="menu-btn" type="button" aria-label="Mở menu" aria-expanded="false" aria-controls="menu">
    <span></span><span></span>
  </button>
  <nav class="menu" id="menu" aria-label="Điều hướng" hidden>
    <div class="menu__paper" aria-hidden="true"></div>
    <div class="menu__sprig" aria-hidden="true">${O({leaves:12,bend:22})}</div>
    <div class="menu__inner">
      <p class="menu__mono">${l(t.monogram.left)}<em>&amp;</em>${l(t.monogram.right)}</p>
      <ol class="menu__list">${s}</ol>
      <div class="menu__info">
        <p><strong>${l(o.weekday)}, ${l(o.dotted)}</strong></p>
        <p>${l(r[0]?.timeNote||o.time)} · ${l(r[0]?.venue||``)}</p>
      </div>
    </div>
  </nav>
  ${i.src?`<button class="fab fab--music" id="music-btn" type="button" aria-label="Bật nhạc nền" aria-pressed="false">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/></svg>
      <span class="fab__bars" aria-hidden="true"><i></i><i></i><i></i></span>
      <span class="fab__label" aria-hidden="true">Bật nhạc</span>
    </button>
    <audio id="bgm" src="${l(m(i.src))}" preload="none" loop></audio>`:``}
  <button class="fab fab--top" id="top-btn" type="button" aria-label="Về đầu trang">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 14l6-6 6 6"/></svg>
  </button>`}function Pe(){let e=u(`#menu-btn`),t=u(`#menu`),n=u(`#top-btn`),r,i=n=>{e.setAttribute(`aria-expanded`,String(n)),e.setAttribute(`aria-label`,n?`Đóng menu`:`Mở menu`),document.body.classList.toggle(`menu-open`,n),document.documentElement.classList.toggle(`is-locked`,n),n?(r=document.activeElement,t.hidden=!1,requestAnimationFrame(()=>t.classList.add(`is-open`)),setTimeout(()=>u(`a`,t)?.focus({preventScroll:!0}),300)):(t.classList.remove(`is-open`),setTimeout(()=>t.hidden=!0,450))};e.addEventListener(`click`,()=>i(e.getAttribute(`aria-expanded`)!==`true`)),d(`[data-nav]`,t).forEach(e=>e.addEventListener(`click`,t=>{t.preventDefault();let n=document.getElementById(e.getAttribute(`href`).slice(1));i(!1),setTimeout(()=>n?.scrollIntoView({behavior:`smooth`}),120)})),document.addEventListener(`keydown`,t=>{t.key===`Escape`&&e.getAttribute(`aria-expanded`)===`true`&&(i(!1),(r||e).focus())}),n.addEventListener(`click`,()=>window.scrollTo({top:0,behavior:`smooth`}));let a=!1,o=()=>{a||(a=!0,requestAnimationFrame(()=>{a=!1;let t=window.scrollY,r=window.innerHeight;n.classList.toggle(`is-on`,t>r*2);let i=d(`.cover, .finale`).some(e=>{let t=e.getBoundingClientRect();return t.top<40&&t.bottom>40});e.classList.toggle(`on-dark`,i)}))};window.addEventListener(`scroll`,o,{passive:!0}),o()}function Fe(){let e=u(`#music-btn`),t=u(`#bgm`);if(!e||!t)return{play(){}};t.volume=a.music.volume??.5;let n=()=>{let n=!t.paused;e.classList.toggle(`is-playing`,n),e.setAttribute(`aria-pressed`,String(n)),e.setAttribute(`aria-label`,n?`Tắt nhạc nền`:`Bật nhạc nền`);let r=e.querySelector(`.fab__label`);r&&(r.textContent=n?`Đang phát`:`Bật nhạc`)};return t.addEventListener(`play`,n),t.addEventListener(`pause`,n),e.addEventListener(`click`,()=>t.paused?t.play().catch(()=>{}):t.pause()),document.addEventListener(`visibilitychange`,()=>document.hidden&&t.pause()),{play(){a.music.playOnOpen&&t.play().catch(()=>{})}}}function Ie(e=document){d(`[data-stagger]`,e).forEach(e=>[...e.children].forEach((e,t)=>e.style.setProperty(`--i`,t)));let t=d(`[data-reveal]`,e);if(f()||!(`IntersectionObserver`in window)){t.forEach(e=>e.classList.add(`is-in`));return}let n=new IntersectionObserver(e=>e.forEach(e=>{e.isIntersecting&&(e.target.classList.add(`is-in`),n.unobserve(e.target))}),{rootMargin:`0px 0px -12% 0px`,threshold:.12});t.forEach(e=>n.observe(e))}function Le(e=document){let t=d(`[data-parallax]`,e),n=d(`[data-progress]`,e);if(!t.length&&!n.length)return;let r=f(),i=!1,a=new Set,o=new IntersectionObserver(e=>e.forEach(e=>e.isIntersecting?a.add(e.target):a.delete(e.target)),{rootMargin:`20% 0px`});[...t,...n].forEach(e=>o.observe(e));let s=()=>{i=!1;let e=window.innerHeight;a.forEach(t=>{let n=(t.dataset.parallax?t.parentElement:t).getBoundingClientRect();if(t.dataset.parallax&&!r){let r=parseFloat(t.dataset.parallax),i=(n.top+n.height/2-e/2)*r;t.style.transform=`translate3d(0, ${(-i).toFixed(1)}px, 0)`}if(t.hasAttribute(`data-progress`)){let r=Math.min(1,Math.max(0,(e*.7-n.top)/n.height));t.style.setProperty(`--p`,r.toFixed(3))}})},c=()=>{i||(i=!0,requestAnimationFrame(s))};window.addEventListener(`scroll`,c,{passive:!0}),window.addEventListener(`resize`,c,{passive:!0}),s(),setTimeout(s,100)}var Re=new URL(`floral-a-ZjsvOnTQ.webp`,import.meta.url).href,ze=new URL(`floral-b-uAYBmGU-.webp`,import.meta.url).href,Be=new URL(`floral-c-C7f5JwzS.webp`,import.meta.url).href;document.documentElement.style.setProperty(`--damask`,re()),document.documentElement.style.setProperty(`--floral-a`,`url(${Re})`),document.documentElement.style.setProperty(`--floral-b`,`url(${ze})`),document.documentElement.style.setProperty(`--floral-c`,`url(${Be})`);var Q=document.getElementById(`app`);Q.innerHTML=`
  <main id="main" class="main">
    ${le()}
    ${ge()}
    ${_e()}
    ${Y()}
    ${be()}
    ${Se()}
    ${Te()}
    ${Ae()}
    ${Me()}
  </main>`,Q.insertAdjacentHTML(`beforeend`,Ne()),Q.insertAdjacentHTML(`afterbegin`,H()),v(Q);var Ve=Fe();Pe(),pe(),ye(),Ce(),Ee(),je(),Le(),ue();var $=document.getElementById(`main`);$.setAttribute(`inert`,``),G({onOpen:({phase:e,skipped:t}={})=>{if(e===`start`)return Ve.play();if($.removeAttribute(`inert`),document.body.classList.add(`is-opened`),Ie(),t){let e=document.getElementById(location.hash.slice(1));requestAnimationFrame(()=>e?.scrollIntoView())}}});