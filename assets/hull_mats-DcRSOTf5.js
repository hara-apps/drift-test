import{o as $e,J as Ge,t as Ke,x as Fe,f as I,b as G,K as je,c as Xe,u as Je,O as Ze,C as Q,X as Qe,Y as ye,V as de,T as Ye,w as et,Z as De,_ as Ae,$ as tt,a0 as Le,a1 as at,q as ze,M as ve,a2 as ie,a3 as ce,j as Be,k as me,E as ot,a4 as Ie,a5 as nt}from"./index-C-r-JgJh.js";import{aS as le,aE as q}from"./operator-DRBcpYMS.js";const rt="drift.matlib/0",st="Библиотека материалов станции (ТЗ 29.11, docs/MATKIT.md, docs/MATERIALS.md). В файле комнаты - только имя или псевдоним. Поменял здесь - поменялось во всех комнатах.",it={wall:"paint_worn_cream",wallDark:"paint_worn_cream:dark",ceil:"paint_worn_cream:ceil",orange:"paint_worn_ochre",yellow:"paint_worn_ochre:yellow",red:"paint_worn_ochre:red",teal:"paint_worn_teal",O2:"paint_worn_teal:o2",N2:"paint_worn_teal:n2",H2:"paint_worn_teal:h2",white:"paint_worn_cream:white",paper:"plastic_panel:paper",floor:"steel_tread",steel:"steel_bare",steelDark:"steel_bare:dark",weld:"steel_bare:weld",bronze:"steel_bare:bronze",copper:"steel_bare:copper",niche:"steel_bare:niche",nicheFrame:"steel_bare",pad:"rubber:pad",cloth:"fabric_upholstery",clothBlue:"fabric_upholstery:blue",clothWarm:"fabric_upholstery:warm",wood:"composite_layered",lamp:"emissive_strip",lampWarm:"emissive_strip:warm",glowWarm:"emissive_strip:hot",emerg:"emissive_strip:red"},lt={thermal_paint:{class:"paint",set:"paint",tint:!0,color:"#8a877f",contrast:.24,ao:.3,rough:[.55,.75],metal:0,normal:.3,wear:{edge:.35,corner:.3,touch:.4,under:"aluminium"},core:"steel",variants:{sun:{color:"#959185"},shade:{color:"#838580"}}},mli_gold:{class:"metal",set:"mli_gold",tint:!0,color:"#c9a25a",rough:[.18,.4],metal:1,normal:1.1,wear:{edge:.25},core:"wool"},mli_silver:{class:"metal",set:"mli_silver",tint:!0,color:"#c8ccd0",rough:[.15,.35],metal:1,normal:1.1,wear:{edge:.25},core:"wool"},anodized_panel:{class:"metal",set:"alu",tint:!0,color:"#3c434b",rough:[.35,.5],metal:.8,normal:.4,wear:{edge:.4,corner:.3},core:"steel",variants:{light:{color:"#a7aeb6"}}},radiator_panel:{class:"paint",set:"alu",tint:!0,color:"#e3e4e0",contrast:.06,ao:.1,rough:[.3,.45],metal:0,normal:.3,wear:{edge:.25,under:"aluminium"},core:"steel"},solar_cell:{class:"metal",set:"solar",color:"#2b3e66",rough:[.08,.2],metal:.6,normal:.5,core:"solid"},truss_tube:{class:"paint",set:"paint",tint:!0,color:"#c9cbc6",contrast:.1,ao:.2,rough:[.5,.65],metal:0,normal:.15,wear:{edge:.55,corner:.4,touch:.5,under:"steel_bare"},core:"steel"},cable_braid:{class:"plain",set:"fabric",tint:!0,color:"#3a3b3e",rough:[.7,.85],metal:0,normal:.8,wear:{floor:.2},core:"copper"},glass_port:{class:"glass",color:"#6f8aa0",rough:[.02,.06],metal:0,core:"solid"},paint_worn_cream:{class:"paint",set:"paint",tint:!0,color:"#c3c6bf",contrast:.12,ao:.2,rough:[.6,.66],metal:0,normal:.15,wear:{edge:.65,floor:.55,corner:.45,touch:.5,under:"primer"},core:"steel",variants:{dark:{color:"#5d646b"},ceil:{color:"#8e928d"},white:{color:"#d9d7cf"}}},paint_worn_teal:{class:"paint",set:"paint",tint:!0,color:"#579294",brand:"#84CBCD",contrast:.12,ao:.2,rough:[.55,.62],metal:0,normal:.15,wear:{edge:.7,floor:.5,corner:.4,touch:.6,under:"primer"},core:"steel",variants:{o2:{color:"#2f6fb8"},n2:{color:"#3c3f44"},h2:{color:"#b8342a"}}},paint_worn_ochre:{class:"paint",set:"paint",tint:!0,color:"#c8641e",contrast:.12,ao:.2,rough:[.55,.62],metal:0,normal:.15,wear:{edge:.7,floor:.5,corner:.4,touch:.6,under:"primer"},core:"steel",variants:{yellow:{color:"#c9a227"},red:{color:"#8e2a22"}}},steel_bare:{class:"metal",set:"steel",tint:!0,color:"#b5bcc2",rough:[.28,.5],metal:1,normal:1,wear:{corner:.5,touch:.6,edge:.25},core:"steel",variants:{dark:{color:"#55595e"},weld:{color:"#e6ecf2"},bronze:{color:"#b8854a"},copper:{color:"#d0794a",core:"copper"},niche:{color:"#8a9096"}}},primer:{class:"metal",set:"steel",tint:!0,color:"#8b9095",contrast:.3,rough:[.55,.7],metal:.25,normal:.4,wear:{corner:.4},core:"steel"},steel_tread:{class:"metal",set:"tread",tint:!0,color:"#6f747a",contrast:.45,rough:[.24,.66],metal:1,normal:1,wear:{floor:.7,corner:.55},core:"steel"},aluminium:{class:"metal",set:"alu",tint:!0,color:"#cdd2d7",rough:[.32,.45],metal:1,normal:.6,wear:{edge:.3,corner:.3},core:"steel"},plastic_panel:{class:"plain",set:"plastic",tint:!0,color:"#d9d7cf",rough:[.42,.6],metal:0,normal:.6,wear:{floor:.45,corner:.45,edge:.25,touch:.4},core:"solid",variants:{paper:{color:"#5d5b55"}}},rubber:{class:"plain",set:"rubber",tint:!0,color:"#1b1c1f",rough:[.82,.95],metal:0,normal:.7,wear:{floor:.3,touch:.3},core:"solid",variants:{pad:{color:"#9a8f6a"}}},fabric_upholstery:{class:"plain",set:"fabric",tint:!0,color:"#6f7a63",rough:[.86,.96],metal:0,normal:1,wear:{touch:.55,floor:.3},core:"foam",variants:{blue:{color:"#3c4f6b"},warm:{color:"#9a7a55"}}},glass:{class:"glass",color:"#9fc4d8",rough:[.03,.08],metal:0,core:"solid"},wood_board:{class:"plain",set:"wood",tint:!1,color:"#d8c2a2",rough:[.72,.86],metal:0,normal:1,wear:{edge:.6,touch:.45,floor:.3},core:"wood"},composite_layered:{class:"plain",set:"plastic",tint:!0,color:"#7d817c",contrast:.35,rough:[.78,.9],metal:0,normal:.5,wear:{edge:.4,touch:.35},core:"fibre"},insulation:{class:"plain",set:"fabric",tint:!0,color:"#d8c48a",rough:[.95,1],metal:0,normal:1.4,wear:{floor:.3},core:"wool"},cable:{class:"plain",set:"rubber",tint:!0,color:"#262729",rough:[.55,.7],metal:0,normal:.5,wear:{floor:.3},core:"copper"},emissive_strip:{class:"glow",color:"#cfe2ff",power:3.2,variants:{warm:{color:"#ffd2a0",power:3},hot:{color:"#ffb060",power:4},red:{color:"#ff2a1a",power:2.6}}},screen:{class:"glow",color:"#9fe0ff",power:1.5}},ct={warm_living:{tint:[1.05,1,.93],env:.6,emerg:.12,note:"жилой отсек: тёплый, аварийные огни тлеют"},cold_service:{tint:[.95,1,1.06],env:.55,emerg:.12,note:"служебный: холодный"},emergency_red:{tint:[1.18,.82,.78],env:.55,emerg:1,note:"авария: красный свет в полную силу"}},mt={hab_v1:"warm_living",hold_v1:"cold_service",shaft_v1:"cold_service"},ft={steel:{color:"#c4cbd1",rough:.3,metal:1,pattern:"scratch"},copper:{color:"#d07a4a",rough:.3,metal:1,pattern:"scratch"},wood:{color:"#b98d55",rough:.75,metal:0,pattern:"grain"},wool:{color:"#d9c27a",rough:1,metal:0,pattern:"fibre"},foam:{color:"#c9bf8e",rough:.95,metal:0,pattern:"pores"},fibre:{color:"#8e9187",rough:.9,metal:0,pattern:"grain"},solid:{color:"",rough:.6,metal:0,pattern:"none"}},F={schema:rt,note:st,aliases:it,materials:lt,moods:ct,kitMood:mt,cores:ft},dt=JSON.parse('{"paint":{"source":"https://ambientcg.com/view?id=Paint004","license":"CC0-1.0","credit":"ambientCG (Paint004), CC0","from":"Paint004 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":1,"mean":0.7216,"files":[{"path":"mat/paint_512_c.webp","size":512,"kind":"c","bytes":1954,"sha256":"cdad176c4e9217a53a3ff8c80ba5b6f7d847e3de70484d6ee80ee65f92dbd52e"},{"path":"mat/paint_512_n.webp","size":512,"kind":"n","bytes":51638,"sha256":"3a402c9f2fb599c874e8a620af035c07f99433a0bb303ba2af80ce279979b016"},{"path":"mat/paint_512_orm.webp","size":512,"kind":"orm","bytes":79328,"sha256":"f405680c8cd55ce515c1fc3f467fa459dc5bdf8b5b58ac47a0b63620adb5e290"},{"path":"mat/paint_1024_c.webp","size":1024,"kind":"c","bytes":6134,"sha256":"5ea301efea1b0efb7bd4f39944dc24d899ba080e3b2789a365a00d0e7b7b2857"},{"path":"mat/paint_1024_n.webp","size":1024,"kind":"n","bytes":244270,"sha256":"3512427a5448e49233865aa677acb80d341bb9b367e4dc879905fb220ad9e6fc"},{"path":"mat/paint_1024_orm.webp","size":1024,"kind":"orm","bytes":291056,"sha256":"c2036606e8eb80ac252718040b87a66db9149e541b5d28aa022ea133b2f8a297"}]},"steel":{"source":"https://ambientcg.com/view?id=Metal009","license":"CC0-1.0","credit":"ambientCG (Metal009), CC0","from":"Metal009 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":1,"mean":0.2976,"files":[{"path":"mat/steel_512_c.webp","size":512,"kind":"c","bytes":15272,"sha256":"ed72bf7a3d856469a313139e92e1d23408c1097c43cd8dd8b8deac2172225c17"},{"path":"mat/steel_512_n.webp","size":512,"kind":"n","bytes":3058,"sha256":"d01669b53ab076d17862f07eecd9da4f8604650f8a1600d208ddd8e1dee6ad89"},{"path":"mat/steel_512_orm.webp","size":512,"kind":"orm","bytes":32378,"sha256":"eb1a5621a2ae1afdc2d9c5127de94b0feef21df464e3591d020c136fb62e5125"},{"path":"mat/steel_1024_c.webp","size":1024,"kind":"c","bytes":54110,"sha256":"a78bf727efc4916fcd502e2e6a98e84b759c789ab3bbafda215c9a19f71c5de9"},{"path":"mat/steel_1024_n.webp","size":1024,"kind":"n","bytes":52266,"sha256":"43a60dd03847a39f7be0c0651de5d4cbaec5afec401f88bee5b1c8cc737c7b34"},{"path":"mat/steel_1024_orm.webp","size":1024,"kind":"orm","bytes":116954,"sha256":"9c60007503cbb1a69b5aebeadac37768177dae552c12f4da122862bf3327851a"}]},"tread":{"source":"https://ambientcg.com/view?id=DiamondPlate001","license":"CC0-1.0","credit":"ambientCG (DiamondPlate001), CC0","from":"DiamondPlate001 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":1,"mean":0.2064,"files":[{"path":"mat/tread_512_c.webp","size":512,"kind":"c","bytes":24566,"sha256":"7798a9c9c3f7e657c5f0c69ba86cf625b704c8c023691a426e956a0f61b7e6ca"},{"path":"mat/tread_512_n.webp","size":512,"kind":"n","bytes":60100,"sha256":"ff0f1ec8cebb74f4ac843fcd702b35a796c3b422308ac6ecbcd23bb2003071bc"},{"path":"mat/tread_512_orm.webp","size":512,"kind":"orm","bytes":104578,"sha256":"a2c6ae9dbdda329f47add601cafc6100d6e960a0e74506731f312a3c574ec0f1"},{"path":"mat/tread_1024_c.webp","size":1024,"kind":"c","bytes":72022,"sha256":"8a6f9da3dbaa5b5007e4dfb3c8d2ea13c2bd26de03dd8853bf47843db6b2233f"},{"path":"mat/tread_1024_n.webp","size":1024,"kind":"n","bytes":276818,"sha256":"62ed5230f3b9c5adea160cd22b336ff3d68903a736f34d39d023f5b1de33e2d3"},{"path":"mat/tread_1024_orm.webp","size":1024,"kind":"orm","bytes":316304,"sha256":"c8059918c8725736c19aaafd6b656d85226cd455bbeade0815afa5491518708e"}]},"alu":{"source":"https://ambientcg.com/view?id=Metal032","license":"CC0-1.0","credit":"ambientCG (Metal032), CC0","from":"Metal032 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":1,"mean":0.2424,"files":[{"path":"mat/alu_512_c.webp","size":512,"kind":"c","bytes":1754,"sha256":"0a2889539aafbbce94b9b9dd80ea008be63d9930e7ca6db4a207cf323622de70"},{"path":"mat/alu_512_n.webp","size":512,"kind":"n","bytes":548,"sha256":"9ec03e47e63acdb84856cf0b7d496d41b32a9854a421dd07271c73167f162d64"},{"path":"mat/alu_512_orm.webp","size":512,"kind":"orm","bytes":2542,"sha256":"2524f7c6cfbd30125f32ecf656928a3b079f1f94c1ff0619de6637abbe81c4f4"},{"path":"mat/alu_1024_c.webp","size":1024,"kind":"c","bytes":15470,"sha256":"b082a5ad93c9cacf9cbd449359ec6c29eec4e82b55f134e919987ffd5f2f5b8d"},{"path":"mat/alu_1024_n.webp","size":1024,"kind":"n","bytes":1948,"sha256":"ef1af1ca38990cdb87cf903847fe7056730f13f1f63d5d0e24d3961b93d4dfd5"},{"path":"mat/alu_1024_orm.webp","size":1024,"kind":"orm","bytes":11818,"sha256":"a95e756157714184113be50063f5b7266d14df75a6416ef75eb9af050f95833b"}]},"plastic":{"source":"https://ambientcg.com/view?id=Plastic010","license":"CC0-1.0","credit":"ambientCG (Plastic010), CC0","from":"Plastic010 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":1,"mean":0.3813,"files":[{"path":"mat/plastic_512_c.webp","size":512,"kind":"c","bytes":716,"sha256":"f723d3ebec4faeed238afd4a9f64f8703352d18334f2f77dfa58b014c7c4ca8d"},{"path":"mat/plastic_512_n.webp","size":512,"kind":"n","bytes":720,"sha256":"3873e72f4f614b9bc4be6722577ec982be84d19c42b76f0f355e2db342b4c699"},{"path":"mat/plastic_512_orm.webp","size":512,"kind":"orm","bytes":20420,"sha256":"8c80ee76f9230e2bc633e9df4faee97bace43b0908c2f1ea3968c9226c688268"},{"path":"mat/plastic_1024_c.webp","size":1024,"kind":"c","bytes":2572,"sha256":"7ecb814a9bebfef36e3f4f1f92298b350dd306a45b40b9cfda9e86d15643641e"},{"path":"mat/plastic_1024_n.webp","size":1024,"kind":"n","bytes":4656,"sha256":"1cb245f47001fb32e52d050364616094249ef70fee10ee2f7793ac2064b5e5a9"},{"path":"mat/plastic_1024_orm.webp","size":1024,"kind":"orm","bytes":88034,"sha256":"45a5fca248f9d4eed8c810ea01e552f48e3806d573b4c6f45d97bec6d2890ea0"}]},"fabric":{"source":"https://ambientcg.com/view?id=Fabric045","license":"CC0-1.0","credit":"ambientCG (Fabric045), CC0","from":"Fabric045 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":0.6,"mean":0.5477,"files":[{"path":"mat/fabric_512_c.webp","size":512,"kind":"c","bytes":77034,"sha256":"00afa8f6578e2d18891bd3b8a6937fbb8a004c2a6cec8aa5d78092b8a0f85c8e"},{"path":"mat/fabric_512_n.webp","size":512,"kind":"n","bytes":156840,"sha256":"a5cba522abdd0753dc626cb5288c6042083cb0be61e2a49e4fcb6c2f8a391e52"},{"path":"mat/fabric_512_orm.webp","size":512,"kind":"orm","bytes":51314,"sha256":"4c3a4e3b298de6b76b31561b2669084b0de3b3694b82d52eb33ac6aaee8f4286"},{"path":"mat/fabric_1024_c.webp","size":1024,"kind":"c","bytes":305958,"sha256":"4e7bed3d58ddeb7f2dac02f26cd30e2d6ab01f1573dc2f3ff0f0583518ba5dbf"},{"path":"mat/fabric_1024_n.webp","size":1024,"kind":"n","bytes":648394,"sha256":"f4a177ac043cf1a8ac03e2385b5669852654aa887a4cd8196b1a5f0539807b86"},{"path":"mat/fabric_1024_orm.webp","size":1024,"kind":"orm","bytes":186704,"sha256":"54345165a1414a751b83b40c13ed3faf205931b78b86434ca6d7e5f39a5b92ae"}]},"wood":{"source":"https://ambientcg.com/view?id=Wood049","license":"CC0-1.0","credit":"ambientCG (Wood049), CC0","from":"Wood049 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":1.2,"mean":0.1375,"files":[{"path":"mat/wood_512_c.webp","size":512,"kind":"c","bytes":37248,"sha256":"3460638a1e10610ab823c289181305f20018b3372b3375c0c6a1fa3c4b2a3cba"},{"path":"mat/wood_512_n.webp","size":512,"kind":"n","bytes":52082,"sha256":"8c8ae90d3169dd9a98d3220c4a884e79e21f1d8678a37151d656d6171afa9be3"},{"path":"mat/wood_512_orm.webp","size":512,"kind":"orm","bytes":58066,"sha256":"17994991500f9ba23c3cbbd028916f6181264f38c8a0c4bb8f0c04e6e52901f5"},{"path":"mat/wood_1024_c.webp","size":1024,"kind":"c","bytes":128480,"sha256":"46ec69dc8118a6739fc9948abf91901e4099729faa05e621662a97d966d17bdb"},{"path":"mat/wood_1024_n.webp","size":1024,"kind":"n","bytes":245894,"sha256":"5ff4997aca0530e16f1d617b21f9b03bb5dfdeca25ab28e7a8275aab24ef2dab"},{"path":"mat/wood_1024_orm.webp","size":1024,"kind":"orm","bytes":315146,"sha256":"ddd6c9e508326bbe9e89cc533c33f783d8ebdf7974ab1922231ef78a02477802"}]},"rubber":{"source":"https://ambientcg.com/view?id=Rubber004","license":"CC0-1.0","credit":"ambientCG (Rubber004), CC0","from":"Rubber004 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":0.8,"mean":0.0248,"files":[{"path":"mat/rubber_512_c.webp","size":512,"kind":"c","bytes":51756,"sha256":"2daac0809c0d3580432fa93fde083f9dde083b736ae6188b5e5dd6d3df5886cb"},{"path":"mat/rubber_512_n.webp","size":512,"kind":"n","bytes":106114,"sha256":"7cafb7bd5f4b09e58d3cf9888da82fc508befc3e0d8064ea7992f66ba948b19b"},{"path":"mat/rubber_512_orm.webp","size":512,"kind":"orm","bytes":54540,"sha256":"ce59a78d15021ad18a0e1a69ff94a4fe81d073cf3f2ce728feb4d220ed3c7983"},{"path":"mat/rubber_1024_c.webp","size":1024,"kind":"c","bytes":217106,"sha256":"f26783eb7c9cbd3ce955af547bad07fec31b1a7f24376669e527a40ec438c2ad"},{"path":"mat/rubber_1024_n.webp","size":1024,"kind":"n","bytes":565042,"sha256":"43065ea3af520e756c24cb96c656b181c5128bfd371b10be498fab82f8005907"},{"path":"mat/rubber_1024_orm.webp","size":1024,"kind":"orm","bytes":366618,"sha256":"8b2c7257df5da49284d26ebe4bb79146e21bad8696f2dba44411fc3a3162255d"}]},"mli_gold":{"source":"https://ambientcg.com/view?id=Foil002","license":"CC0-1.0","credit":"ambientCG (Foil002), CC0","from":"Foil002 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":0.8,"mean":0.6955,"files":[{"path":"mat/mli_gold_512_c.webp","size":512,"kind":"c","bytes":718,"sha256":"9b87acb6a3d27693e69eb9b78fbfcc63beb2d94035f14b38abd4530d97cfc0a9"},{"path":"mat/mli_gold_512_n.webp","size":512,"kind":"n","bytes":126508,"sha256":"71c630e41c6881bf6591cb4e636f2c0a574e8ed71a58d4e701dbbb92db80201c"},{"path":"mat/mli_gold_512_orm.webp","size":512,"kind":"orm","bytes":13196,"sha256":"42a30d506a6f8886c1a44b479a0a45921971a686057b339db055346d72748dde"},{"path":"mat/mli_gold_1024_c.webp","size":1024,"kind":"c","bytes":3778,"sha256":"b750b8005934b65a4476cea8c1cd5bae54dcbb0bb38eef901bda9bae427ac11b"},{"path":"mat/mli_gold_1024_n.webp","size":1024,"kind":"n","bytes":442852,"sha256":"2f7aab47dbdde2f933bb8f7f215fe6285677dbfb5377376be38a9e615bacbdd6"},{"path":"mat/mli_gold_1024_orm.webp","size":1024,"kind":"orm","bytes":52352,"sha256":"6b4a54b89f15bdc2b2f116e3b59c6284c420aa3076ad99df58a20931ab5b05aa"}]},"mli_silver":{"source":"https://ambientcg.com/view?id=Foil003","license":"CC0-1.0","credit":"ambientCG (Foil003), CC0","from":"Foil003 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":0.8,"mean":0.2141,"files":[{"path":"mat/mli_silver_512_c.webp","size":512,"kind":"c","bytes":1682,"sha256":"a5ce04515eb5dcc822f97ed4498c3f4653b4187415266f25b6f0c56e5f479cf6"},{"path":"mat/mli_silver_512_n.webp","size":512,"kind":"n","bytes":73934,"sha256":"0500578168f69e562cf769eb187267defdf2f6408e5c7a0456c3c617a5e29f14"},{"path":"mat/mli_silver_512_orm.webp","size":512,"kind":"orm","bytes":4550,"sha256":"7479769b782f269e4e1b77d64697d9a7a272631b9b18b4adf196d6ac4c82b22a"},{"path":"mat/mli_silver_1024_c.webp","size":1024,"kind":"c","bytes":12828,"sha256":"d341ee0ddd022a871845638b1316d149c1363a0c2709746252467407b7c7aeb6"},{"path":"mat/mli_silver_1024_n.webp","size":1024,"kind":"n","bytes":260462,"sha256":"021c4f389644a1b55d704016ffb4f2148608d11da2ab5e0cbd2cfd342e1f55cc"},{"path":"mat/mli_silver_1024_orm.webp","size":1024,"kind":"orm","bytes":23644,"sha256":"0334810717f52d823370067ff5e4d5c2f2799173117f0a10f886a847c951c8ca"}]},"solar":{"source":"https://ambientcg.com/view?id=SolarPanel003","license":"CC0-1.0","credit":"ambientCG (SolarPanel003), CC0","from":"SolarPanel003 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":1,"mean":0.0544,"files":[{"path":"mat/solar_512_c.webp","size":512,"kind":"c","bytes":56536,"sha256":"29f4685afb087cbf000ff7c8e43b5d2fca7539ab33ca2eb92963f3a891300394"},{"path":"mat/solar_512_n.webp","size":512,"kind":"n","bytes":5368,"sha256":"84dcf2ffa7e0f15ed0dae7d49686518c7078c28e77ac6c9ffbe8cdcf244aad88"},{"path":"mat/solar_512_orm.webp","size":512,"kind":"orm","bytes":32668,"sha256":"35f28b66901718fc0c44b0d23a4f7a331ee6ec3a3aa805c8c41906107d3febc2"},{"path":"mat/solar_1024_c.webp","size":1024,"kind":"c","bytes":170740,"sha256":"e7679c651ec8e4db48c091f50421f61da123cd766d2e530e95087019267b1de0"},{"path":"mat/solar_1024_n.webp","size":1024,"kind":"n","bytes":22136,"sha256":"f4a8147add53a04a886f7bee812acb1dc3766d50a09c26bd3d02b7a9c8119417"},{"path":"mat/solar_1024_orm.webp","size":1024,"kind":"orm","bytes":92570,"sha256":"325fedc06a6f42eca5506fa091ff8c0ebebf4652eca47ccef461461d52d4053c"}]}}'),We={sets:dt},ue=(t,a)=>!!t&&Object.prototype.hasOwnProperty.call(t,a);function J(t,a){if(!a||typeof a!="string")return null;let e=a,n=0;for(;ue(t.aliases,e)&&n++<4;)e=t.aliases[e];const[s,l="",i]=e.split(":");if(i!==void 0||!ue(t.materials,s))return null;const o=t.materials[s];if(l&&!ue(o.variants,l))return null;const m=l?{...o,...o.variants[l]}:{...o};return delete m.variants,{key:a,name:s,variant:l,def:m}}const U=16,Ve=["scorch","weld_seam","drag_marks","dust_settled","plain_frost","frost_lattice","walk_path","condensate_streak","breach_sweep"],ut=["factory","watch","after"],$=6,kt=8,xe=8,bt={none:0,scratch:1,grain:2,fibre:3,pores:4},ht=`
attribute vec3 aMkHalf; attribute vec3 aMkMid;
#ifdef MK_FLAT
attribute vec3 aFlat; attribute vec3 aFlatN;
#endif
#ifdef MK_CUT
attribute float aCut;
#endif
varying vec3 vMkP; varying vec3 vMkN; varying vec3 vMkR; varying vec3 vMkH; varying vec3 vMkM; varying vec3 vMkO; varying float vMkCut;
`,pt=`
#include <worldpos_vertex>
#ifdef MK_FLAT
  // лист обшивки (src/matkit/dress.js) несёт полуразмеры и середину в плоских координатах; остальное неподвижное - нули
  vMkP = aFlat; vMkN = aFlatN; vMkR = aFlat; vMkH = aMkHalf; vMkM = aMkMid; vMkO = aMkMid;
#else
  vMkP = transformed; vMkN = objectNormal; vMkH = aMkHalf; vMkM = aMkMid;
  vec4 mkW = vec4(transformed, 1.0);
  #ifdef USE_BATCHING
  mkW = batchingMatrix * mkW;
  #endif
  #ifdef USE_INSTANCING
  mkW = instanceMatrix * mkW;
  #endif
  mkW = modelMatrix * mkW;
  // начало координат самой детали в мире: у плиток обшивки одного размера геометрия одна, а лист к листу - разный
  vec4 mkO = vec4(0.0, 0.0, 0.0, 1.0);
  #ifdef USE_BATCHING
  mkO = batchingMatrix * mkO;
  #endif
  #ifdef USE_INSTANCING
  mkO = instanceMatrix * mkO;
  #endif
  vMkO = (modelMatrix * mkO).xyz;
  // обратный изгиб кольца (engine/builder.js bendPoint, RING = 42 м): плоские координаты комнаты
  float mkRr = length(vec2(mkW.z, 42.0 - mkW.y));
  vMkR = vec3(mkW.x, 42.0 - mkRr, atan(mkW.z, 42.0 - mkW.y) * 42.0);
#endif
#ifdef MK_CUT
  vMkCut = aCut;
#else
  vMkCut = 0.0;
#endif
`,Mt=`
uniform sampler2D uMkC; uniform sampler2D uMkN; uniform sampler2D uMkORM;
uniform float uMkTile; uniform vec3 uMkColor; uniform vec2 uMkRough; uniform float uMkMetal; uniform float uMkNormal;
uniform float uMkTint; uniform float uMkMean; uniform float uMkContrast; uniform float uMkAOk; uniform vec4 uMkWear;
uniform vec3 uMkUnder; uniform vec2 uMkUnderRM;
uniform vec3 uMkCore; uniform vec2 uMkCoreRM; uniform float uMkCorePat;
uniform vec3 uRoomMin; uniform vec3 uRoomMax;
uniform vec4 uMkTouch[${xe}];
uniform int uMkGlowN; uniform vec4 uMkGlP[${$}]; uniform vec3 uMkGlD[${$}]; uniform vec3 uMkGlC[${$}];      // свет излучателей (glow.js)
uniform vec4 uMkTr[${U}]; uniform vec4 uMkTrB[${U}]; uniform vec4 uMkTrC[${U}]; uniform float uMkDust;
#ifdef MK_FOG
// пар у пола (state.air.fog): k, h (м), -, время; область по плану x0, z0, x1, z1; цвет; глаз в плоских координатах
uniform vec4 uMkFog; uniform vec4 uMkFogB; uniform vec3 uMkFogC; uniform vec3 uMkEye;
float mkBoxSoft(vec2 p, vec4 b) { vec2 d = max(b.xy - p, p - b.zw); return 1.0 - smoothstep(-0.35, 0.35, max(d.x, d.y)); }
#endif
#ifdef MK_VOL
uniform highp sampler3D uMkVol; uniform vec3 uMkVolS; uniform vec4 uMkVolK; uniform vec3 uMkVolB0[MK_VOLN]; uniform vec3 uMkVolB1[MK_VOLN];      // запечённые следы по площади (state.js bakeVolume)
#endif
// координаты следа на плоскости грани (две оси, кроме главной оси нормали mkAn); раскрывается внутри main
#define MK_Q(d) (mkAn.x > 0.5 ? (d).zy : (mkAn.y > 0.5 ? (d).xz : (d).xy))
uniform float uMkOff;
varying vec3 vMkP; varying vec3 vMkN; varying vec3 vMkR; varying vec3 vMkH; varying vec3 vMkM; varying vec3 vMkO; varying float vMkCut;
float mkHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float mkNoise(vec3 x) {
  vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(mkHash(i), mkHash(i + vec3(1, 0, 0)), f.x), mix(mkHash(i + vec3(0, 1, 0)), mkHash(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(mkHash(i + vec3(0, 0, 1)), mkHash(i + vec3(1, 0, 1)), f.x), mix(mkHash(i + vec3(0, 1, 1)), mkHash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
float mkFbm(vec3 p) { return 0.5 * mkNoise(p) + 0.25 * mkNoise(p * 2.03 + 7.1) + 0.125 * mkNoise(p * 4.07 + 3.3) + 0.125 * mkNoise(p * 8.1 + 1.7); }
// нормаль по производным экрана (как perturbNormal2Arb three.js): касательных у геометрии нет и не нужно
vec3 mkPerturb(vec3 N, vec3 q0, vec3 q1, vec2 st0, vec2 st1, vec3 tn) {
  vec3 q1perp = cross(q1, N), q0perp = cross(N, q0);
  vec3 T = q1perp * st0.x + q0perp * st1.x, B = q1perp * st0.y + q0perp * st1.y;
  float det = max(dot(T, T), dot(B, B)), s = det == 0.0 ? 0.0 : inversesqrt(det);
  return normalize(T * (tn.x * s) + B * (tn.y * s) + N * tn.z);
}
`,vt=`
  vec3 mkAn = abs(normalize(vMkN));
  // проекция по главной оси грани; uv в плитках набора
  vec2 mkUv = (mkAn.x > mkAn.y && mkAn.x > mkAn.z) ? vMkP.zy : (mkAn.y > mkAn.z ? vMkP.xz : vMkP.xy);
  mkUv /= uMkTile;
  // производные ДО любых ветвлений (fwidth внутри ветки не определён: GPU Apple, см. materials.js)
  vec3 mkQ0 = dFdx(-vViewPosition), mkQ1 = dFdy(-vViewPosition);
  vec2 mkS0 = dFdx(mkUv), mkS1 = dFdy(mkUv);
  vec4 mkCs = texture2D(uMkC, mkUv), mkOs = texture2D(uMkORM, mkUv);
  vec3 mkTN = texture2D(uMkN, mkUv).xyz * 2.0 - 1.0;
#ifdef MK_TRI
  // компьютер: цвет и шероховатость смешаны по трём осям - без шва на трубах и баллонах. Только где главная ось не
  // преобладает: стены, пол, потолок выровнены по осям, и шесть лишних выборок там не нужны (этап 2, замер 29.11:
  // шейдер библиотеки стоил +48 % кадра стенда). Внутри ветки - выборка по производным, посчитанным ДО неё
  vec3 mkPx = dFdx(vMkP) / uMkTile, mkPy = dFdy(vMkP) / uMkTile;
  if (max(mkAn.x, max(mkAn.y, mkAn.z)) < 0.97) {
    vec3 mkW3 = pow(mkAn, vec3(4.0)); mkW3 /= (mkW3.x + mkW3.y + mkW3.z);
    vec3 q = vMkP / uMkTile;
    mkCs = textureGrad(uMkC, q.zy, mkPx.zy, mkPy.zy) * mkW3.x + textureGrad(uMkC, q.xz, mkPx.xz, mkPy.xz) * mkW3.y + textureGrad(uMkC, q.xy, mkPx.xy, mkPy.xy) * mkW3.z;
    mkOs = textureGrad(uMkORM, q.zy, mkPx.zy, mkPy.zy) * mkW3.x + textureGrad(uMkORM, q.xz, mkPx.xz, mkPy.xz) * mkW3.y + textureGrad(uMkORM, q.xy, mkPx.xy, mkPy.xy) * mkW3.z;
  }
#endif
  vec3 mkCl = mkCs.rgb;
  float mkLum = dot(mkCl, vec3(0.2126, 0.7152, 0.0722));
  vec3 mkBase = uMkColor;
#ifdef USE_COLOR
  mkBase = vColor.rgb;          // оттенок варианта в вершинах (неподвижное: один меш на материал, вариант - цветом)
#endif
  // оттенок: яркость набора относительно его средней, сжатая до uMkContrast (тёмный набор иначе раздувал свои пятна)
  vec3 mkAlb = uMkTint > 0.5 ? mkBase * clamp(mix(1.0, mkLum / max(uMkMean, 0.02), uMkContrast), 0.0, 1.6) : mkCl * mkBase;
  // затенение набора - с силой материала (у краски Paint004 в нём потёки: плейтест 29.11 «фанера»)
  float mkRough = mix(uMkRough.x, uMkRough.y, mkOs.g), mkMetal = uMkMetal, mkAO = mix(1.0, mkOs.r, uMkAOk);
  // лист к листу: у неподвижного - ячейка 1 м (по грани), у тела - сама деталь (по её месту в мире):
  // тон ±7 %, блеск ±0.06. Одинаково ровные поверхности - половина «нарисованного» вида (этап 1, отличие 4)
#ifdef MK_FLAT
  float mkSheet = vMkH.x > 0.0 ? mkHash(floor(vMkM * 3.0) + 0.37) : mkHash(floor(vMkP + vMkN * 0.5) + 0.37);      // лист обшивки - сам лист
#else
  float mkSheet = mkHash(floor(vMkO * 3.0) + 1.91);
#endif
  // плейтест Рена 29.11: тон лист к листу 3-5 %, не «белая рядом с коричневой»
  mkAlb *= 0.98 + 0.04 * mkSheet;
  mkRough = clamp(mkRough + (mkSheet - 0.5) * 0.06, 0.02, 1.0);
  mkTN.xy *= uMkNormal;

  // ── маски износа ──
  vec3 mkPn = vMkP * 7.0;
  float mkN1 = mkFbm(mkPn), mkN2 = mkFbm(vMkP * 23.0 + 5.0);
  // кромка: второе по малости расстояние до граней коробки (на грани одно из трёх - ноль)
  float mkEdge = 0.0, mkSeam = 1.0;
  if (vMkH.x > 0.0) {
    vec3 d = max(vMkH - abs(vMkP - vMkM), 0.0);
    float m1 = min(d.x, min(d.y, d.z)), m3 = max(d.x, max(d.y, d.z)), m2 = d.x + d.y + d.z - m1 - m3;
    mkEdge = 1.0 - smoothstep(0.004, 0.012 + 0.05 * mkN1, m2);
    mkSeam = mix(0.42, 1.0, smoothstep(0.0012, 0.0045, m2));      // затенение в фаске: шов между листами читается линией
  }
  float mkH = vMkR.y - uRoomMin.y;
  // «пол» - низ ВЕРТИКАЛЬНЫХ граней (стены, ножки, ящики у пола); сама плоскость пола грязнится только у стен (углы)
  float mkFloor = (1.0 - smoothstep(0.0, 0.25 + 0.35 * mkN1, mkH)) * (1.0 - mkAn.y);
  vec3 mkD0 = max(vMkR - uRoomMin, 0.0), mkD1 = max(uRoomMax - vMkR, 0.0);
  // угол: близость к ДРУГИМ плоскостям комнаты; своя плоскость не считается (до 30.11 стена была «углом» целиком, и
  // сколы рассыпались по полю листа - плейтест Рена п. 3)
  float mkCorner = clamp((exp(-mkD0.x * 5.0) + exp(-mkD1.x * 5.0)) * (1.0 - mkAn.x) + (exp(-mkD0.z * 5.0) + exp(-mkD1.z * 5.0)) * (1.0 - mkAn.z)
                 + exp(-mkD1.y * 4.0) * (1.0 - mkAn.y), 0.0, 1.0);
  // руки: полоса 0,9-1,3 м на вертикальном; болты листа обшивки: кольцо 3,5 см вокруг точек крепления (вершины листа,
  // отступ 6 см) - там, где крутят ключом
  float mkHand = (smoothstep(0.82, 0.92, mkH) - smoothstep(1.28, 1.38, mkH)) * (1.0 - mkAn.y);
  float mkBolt = 0.0;
  if (vMkH.x > 0.0) {
    vec3 q = abs(vMkP - vMkM), hh = vMkH;
    vec2 qq = mkAn.x > 0.5 ? q.zy : (mkAn.z > 0.5 ? q.xy : q.xz), hv = mkAn.x > 0.5 ? hh.zy : (mkAn.z > 0.5 ? hh.xy : hh.xz);
    mkBolt = 1.0 - smoothstep(0.012, 0.035, length(qq - max(hv - 0.06, 0.0)));
  }
  float mkTouch = 0.0;
  for (int i = 0; i < ${xe}; i++) { vec4 t = uMkTouch[i]; if (t.w > 0.0) mkTouch = max(mkTouch, 1.0 - smoothstep(t.w * 0.3, t.w, distance(vMkR, t.xyz))); }

  // ── краска на подложке: скол по маскам и шуму ──
  // кромка облезает УЧАСТКАМИ: крупный шум вдоль ребра гасит часть длины (29.11 этап 2: сплошная светлая линия по
  // каждому листу обшивки читалась как обводка, а не как износ)
  float mkEdgeRun = smoothstep(0.42, 0.68, mkFbm(vMkP * 2.3 + 11.0));
  // руки краску до грунта не сбивают (плейтест 29.11: клякса посреди столешницы) - они её затирают, это ниже
  float mkWearM = max(max(mkEdge * uMkWear.x * mkEdgeRun, mkFloor * uMkWear.y * 0.8), max(mkCorner * uMkWear.z * 0.6, max(mkHand * uMkWear.w * 0.55, mkBolt * 0.7)));
  float mkScuff = mkTouch * uMkWear.w;
  float mkChip = 0.0;
#ifdef MK_PAINT
  float mkT = mkWearM * 1.25 + (mkN2 - 0.5) * 0.9 + (mkN1 - 0.5) * 0.5;
  // скол только там, где есть износ: без маски шум сам по себе порога не переходит (29.11: точки по всей стене)
  mkChip = smoothstep(0.62, 0.66, mkT) * smoothstep(0.18, 0.4, mkWearM);
  float mkRim = smoothstep(0.52, 0.62, mkT) * smoothstep(0.18, 0.4, mkWearM) * (1.0 - mkChip);          // край краски у скола: темнее, толщина слоя
  vec3 mkUnder = uMkUnder * (0.75 + 0.5 * mkN2);
  mkAlb = mix(mkAlb * (1.0 - 0.35 * mkRim), mkUnder, mkChip);
  mkRough = mix(mkRough, uMkUnderRM.x + 0.15 * mkN1, mkChip);
  mkMetal = mix(mkMetal, uMkUnderRM.y, mkChip);
  mkTN = mix(mkTN, vec3(0.0, 0.0, 1.0), mkChip * 0.8);
  // затёрто руками: краска матовее и чуть темнее, без скола
  mkAlb *= 1.0 - 0.12 * mkScuff * (0.6 + 0.4 * mkN2);
  mkRough = mix(mkRough, min(1.0, mkRough + 0.15), mkScuff);
#else
  // голый металл и прочее: там, где трут, - блеск и светлее; на кромке - тоже
  float mkPolish = max(mkTouch * uMkWear.w, mkEdge * uMkWear.x) * (0.6 + 0.4 * mkN2);
  mkRough = mix(mkRough, mkRough * 0.45, mkPolish);
  mkAlb *= 1.0 + 0.25 * mkPolish * mkMetal;
#endif
  // кольца от посуды и следы ладоней: верх горизонтальных поверхностей на высоте стола (0,6-1,3 м), бледно
  if (vMkN.y > 0.0 && mkAn.y > 0.9 && mkH > 0.6 && mkH < 1.3) {
    vec2 rc = vMkP.xz / 0.22, rf = fract(rc) - 0.5; vec2 ri = floor(rc);
    float rh = mkHash(vec3(ri, 3.7)), rr = 0.17 + 0.06 * mkHash(vec3(ri, 9.1));
    float ring = (1.0 - smoothstep(0.0, 0.025, abs(length(rf + (vec2(mkHash(vec3(ri, 1.3)), mkHash(vec3(ri, 2.9))) - 0.5) * 0.3) - rr))) * step(rh, 0.35);
    mkAlb *= 1.0 - 0.10 * ring;
    mkRough = mix(mkRough, mkRough * 0.7, ring);
  }
  // грязь: у пола и в углах, пятнами; гуще в низинах рельефа (AO набора)
  float mkDirt = clamp(mkFloor * uMkWear.y + mkCorner * uMkWear.z * 0.7, 0.0, 1.0) * smoothstep(0.25, 0.75, mkN1 + (1.0 - mkAO) * 0.4) * (1.0 - mkChip * 0.5);
  mkAlb = mix(mkAlb, mkAlb * vec3(0.52, 0.47, 0.40), mkDirt * 0.85);
  mkRough = mix(mkRough, max(mkRough, 0.82), mkDirt * 0.7);
  mkMetal *= 1.0 - mkDirt * 0.6;

  // ── состояние отсека (src/matkit/state.js): следы поверх любого материала, в координатах комнаты ──
  // пыль общим уровнем: верх горизонтального, гуще в низинах рельефа и в углах
  float mkDu = uMkDust * smoothstep(0.55, 0.95, vMkN.y > 0.0 ? mkAn.y : 0.0) * (0.55 + 0.45 * mkN1) * (0.7 + 0.3 * (1.0 - mkAO) + 0.3 * mkCorner);
  // виды - SHADER_KINDS state.js по порядку; цель - коробка (центр T.xyz, полуразмер C.xyz), возраст C.w: 0 заводское,
  // 1 дни вахты, 2 после. Вне коробки (с запасом 2 см) след не считается
  // собирается только нужное комнате (index.js): MK_TRACES - число шейдерных следов, MK_K_<вид> - есть такой вид.
  // Без этого SwiftShader стенда исполнял все девять веток в каждом из 16 проходов: кадр «Камбуза» 2,4 -> 11,4 с
#ifdef MK_TRACES
  for (int i = 0; i < MK_TRACES; i++) {
    vec4 T = uMkTr[i], B = uMkTrB[i], Cx = uMkTrC[i];
    if (B.x < -0.5) continue;
    vec3 d = vMkR - T.xyz, ad = abs(d);
    if (any(greaterThan(ad, Cx.xyz + 0.02))) continue;
    // ЦЕНА (Рен 30.11: не больше +30 % к main на стенде, сторож tools/mat_cost.mjs): здесь только общее и дешёвое. Шум
    // своего следа считают малые цели (подпалина, шов, решётка); следы по площади (пыль, иней, тропа, выброс) берут шум
    // материала mkN1/mkN2, он уже посчитан - на большой цели свой шум на каждой точке стоил «Холодильной» +80 % кадра
    float k = B.w, kind = B.x, age = Cx.w, fresh = step(1.5, age), old = step(0.5, age) * (1.0 - fresh);
    // край коробки: 1 внутри, к границе гаснет (следы по площади)
    vec3 ein = Cx.xyz - ad; float edgeIn = smoothstep(0.0, 0.12, min(min(ein.x + (mkAn.x > 0.5 ? 1.0 : 0.0), ein.y + (mkAn.y > 0.5 ? 1.0 : 0.0)), ein.z + (mkAn.z > 0.5 ? 1.0 : 0.0)));
#ifdef MK_K_SCORCH
    if (abs(kind - 0.0) < 0.5) {                     // scorch: чёрный центр, кайма побежалости (свежая - синева, старая - бурая), редкие лучи искр
      float dist = length(d); if (dist > T.w) continue;           // только круг, не вся коробка цели
      vec2 q = MK_Q(d); float f = 1.0 - smoothstep(0.15 * T.w, T.w, dist), nz = mkN2;
      float c = f * (0.65 + 0.5 * nz) * k, rr = dist / T.w, rim = smoothstep(0.55, 0.8, rr) * (1.0 - smoothstep(0.85, 1.0, rr));
      // лучи искр: угол без atan - доля вдоль двух осей, хэш сектора (36 секторов)
      vec2 qn = q / max(length(q), 1e-4); float sa = (qn.y >= 0.0 ? 1.0 - qn.x : 3.0 + qn.x) * 9.0, w = 1.0 - abs(fract(sa) - 0.5) * 2.0;
      float ray = step(0.8, mkHash(vec3(floor(sa), T.xz))) * (1.0 - rr) * smoothstep(0.75, 1.0, w);
      mkAlb = mix(mkAlb, vec3(0.025, 0.02, 0.018), clamp(c + ray * 0.4 * k, 0.0, 0.92));
      mkAlb = mix(mkAlb, mkAlb * mix(vec3(0.55, 0.38, 0.22), vec3(0.42, 0.45, 0.78), fresh), rim * (0.6 - 0.2 * old) * k);
      mkRough = mix(mkRough, 0.92, clamp(c, 0.0, 1.0)); mkMetal *= 1.0 - clamp(c, 0.0, 1.0);
    }
#endif
#ifdef MK_K_WELD_SEAM
    if (abs(kind - 1.0) < 0.5) {              // weld_seam: грубый валик вдоль dir (dir 0 - вертикальный), побежалость; старый - темнее
      vec3 ax = length(B.yz) > 0.1 ? vec3(B.y, 0.0, B.z) : vec3(0.0, 1.0, 0.0); float t = clamp(dot(d, ax), -T.w, T.w); float dl = length(d - ax * t);
      if (dl > 0.07) continue;
      float nz = mkNoise(vMkR * 9.0 + float(i) * 3.1);
      float wob = 0.004 * sin(t * 90.0 + nz * 3.0), bead = 1.0 - smoothstep(0.007 + wob, 0.014 + wob, dl), halo = (1.0 - smoothstep(0.014, 0.06, dl)) * (1.0 - bead);
      mkAlb = mix(mkAlb, vec3(0.16, 0.16, 0.17) * (0.8 + 0.4 * mkNoise(vMkR * 300.0)) * (1.0 - 0.3 * old), bead * k);
      mkAlb = mix(mkAlb, mkAlb * mix(vec3(0.6, 0.5, 0.42), mix(vec3(0.45, 0.5, 0.85), vec3(0.75, 0.5, 0.3), smoothstep(0.014, 0.06, dl)), 1.0 - 0.6 * old), halo * 0.7 * k);
      mkRough = mix(mkRough, 0.45, bead * k); mkMetal = mix(mkMetal, 0.85, bead * k);
    }
#endif
#ifdef MK_K_DRAG_MARKS
    if (abs(kind - 2.0) < 0.5) {              // drag_marks: парные борозды вдоль dir, светлый металл, по полу
      vec2 dir = B.yz, perp = vec2(-dir.y, dir.x); float along = dot(d.xz, dir), side = dot(d.xz, perp);
      float pair = (1.0 - smoothstep(0.015, 0.03, abs(abs(side) - 0.12))) * (1.0 - smoothstep(0.7 * T.w, T.w, abs(along)));
      float lines = smoothstep(0.55, 1.0, mkNoise(vec3(side * 160.0, 0.0, along * 2.0))) * pair * mkAn.y;
      mkAlb = mix(mkAlb, vec3(0.62, 0.64, 0.66), lines * 0.8 * k); mkRough = mix(mkRough, 0.22, lines * k); mkMetal = mix(mkMetal, 1.0, lines * k);
    }
#endif
#ifdef MK_K_DUST_SETTLED
    if (abs(kind - 3.0) < 0.5) {              // dust_settled: ровная нетронутая пыль на горизонтальном внутри цели
      // у высокой цели (галерея, стеллаж) - только верх: настил, а не пол под ним
      if (vMkN.y < 0.5 || (Cx.y > 0.3 && d.y < Cx.y * 0.4)) continue;
      mkDu = max(mkDu, edgeIn * k * (0.75 + 0.25 * mkN1));
    }
#endif
#ifdef MK_K_PLAIN_FROST
    if (abs(kind - 4.0) < 0.5) {              // plain_frost: налёт без рисунка, островами; гуще к краю цели, к углам и кромкам
      // холодный бело-голубой налёт с мелкой зернью (на кремовой краске белый без оттенка не читался)
      float isl = smoothstep(0.38, 0.66, (0.65 * mkN1 + 0.35 * mkN2) + 0.25 * (1.0 - edgeIn) + 0.3 * mkCorner + 0.25 * mkEdge);
      float fr = isl * k * (0.75 + 0.25 * mkN2);
      mkAlb = mix(mkAlb, vec3(0.74, 0.82, 0.9), fr * 0.9); mkRough = mix(mkRough, 0.55, fr); mkMetal *= 1.0 - fr;
    }
#endif
#ifdef MK_K_FROST_LATTICE
    if (abs(kind - 5.0) < 0.5) {              // frost_lattice: по шву (как weld_seam) решётка: ветка, и втрое меньше; не тает
      vec3 ax = length(B.yz) > 0.1 ? vec3(B.y, 0.0, B.z) : vec3(0.0, 1.0, 0.0); float t = dot(d, ax); float dl = length(d - ax * clamp(t, -T.w, T.w));
      if (dl > 0.1) continue;
      vec2 q = MK_Q(d); float nz = mkNoise(vMkR * 9.0 + float(i) * 3.1);
      vec2 g1 = abs(fract(q * 22.0) - 0.5), g3 = abs(fract(q * 66.0) - 0.5);
      float lat = max(1.0 - smoothstep(0.03, 0.08, min(g1.x, g1.y)), 0.6 * (1.0 - smoothstep(0.03, 0.08, min(g3.x, g3.y))));
      float band = 1.0 - smoothstep(0.02, 0.06 + 0.03 * nz, dl);
      mkAlb = mix(mkAlb, vec3(0.86, 0.9, 0.92), lat * band * k * 0.9); mkRough = mix(mkRough, 0.35, lat * band * k);
    }
#endif
#ifdef MK_K_WALK_PATH
    if (abs(kind - 6.0) < 0.5) {              // walk_path: вытертая тропа - пыль и грязь стёрты, металл светлее и глаже
      float p = edgeIn * mkAn.y * k * (0.6 + 0.4 * smoothstep(0.3, 0.7, mkN1));
      mkDu *= 1.0 - p; mkAlb = mix(mkAlb, mkAlb * 1.3 + 0.03, p * 0.7); mkRough = mix(mkRough, mkRough * 0.5, p); mkMetal = mix(mkMetal, max(mkMetal, 0.7), p * 0.6);
    }
#endif
#ifdef MK_K_CONDENSATE_STREAK
    if (abs(kind - 7.0) < 0.5) {              // condensate_streak: потёки сверху вниз по вертикальному, мокрые, с тёмной кромкой внизу
      if (mkAn.y > 0.5) continue;
      // колонка потёка - хэш полосы 5,5 см (шум не нужен: потёк ровный по ширине)
      float u = mkAn.x > 0.5 ? d.z : d.x, col = mkHash(vec3(floor(u * 18.0), float(i), 7.0)), len = Cx.y * 2.0 * (0.3 + 0.7 * col);
      float fromTop = Cx.y - d.y, wet = step(0.55, col) * (1.0 - smoothstep(len * 0.8, len, fromTop)) * (1.0 - mkAn.y);
      float tide = step(0.55, col) * (1.0 - smoothstep(0.0, 0.025, abs(fromTop - len * 0.9))) * (1.0 - mkAn.y);
      mkAlb = mix(mkAlb, mkAlb * 0.72, wet * k); mkAlb = mix(mkAlb, mkAlb * 0.45, tide * k * 0.8); mkRough = mix(mkRough, 0.2, wet * k);
    }
#endif
#ifdef MK_K_BREACH_SWEEP
    if (abs(kind - 8.0) < 0.5) {                              // breach_sweep: полоса у стены - мелкий мусор и иней штрихами вдоль dir, к стене гуще
      vec2 dir = length(B.yz) > 0.1 ? B.yz : vec2(0.0, 1.0); float along = dot(d.xz, dir) / max(dot(abs(dir), Cx.xz), 0.01);
      float dens = edgeIn * mkAn.y * smoothstep(-1.0, 1.0, along) * k;
      if (dens < 0.01) continue;
      // штрихи вдоль выброса: хэш полоски 1,7 см поперёк и длина по шуму материала (без своего шума на точку)
      float side = dot(d.xz, vec2(-dir.y, dir.x)), sh = mkHash(vec3(floor(side * 60.0), T.xz));
      float grit = step(0.72, mkN2) * dens, streak = step(0.7, sh) * smoothstep(0.45, 0.75, mkN1 + 0.3 * sh) * dens;
      mkAlb = mix(mkAlb, vec3(0.06, 0.055, 0.05), grit * 0.8); mkAlb = mix(mkAlb, vec3(0.8, 0.83, 0.86), streak * 0.6); mkRough = mix(mkRough, 0.85, max(grit, streak));
    }
#endif
  }
#endif
#ifdef MK_VOL
  // следы по площади - одной выборкой запечённого объёма; огибающая из объёма, рисунок из шума материала (как в цикле)
  bool mkInV = false;      // объём читается только в коробках следов по площади (state.js bakeVolume boxes)
  for (int i = 0; i < MK_VOLN; i++) if (all(greaterThanEqual(vMkR, uMkVolB0[i])) && all(lessThanEqual(vMkR, uMkVolB1[i]))) { mkInV = true; break; }
  if (mkInV) {
    vec3 vn = vec3(textureSize(uMkVol, 0)), vuv = (clamp(vMkR / uMkVolS, 0.0, 1.0) * (vn - 1.0) + 0.5) / vn;
    vec4 V = texture(uMkVol, vuv);
#ifdef MK_V_PLAIN_FROST
    if (V.r > 0.004) {                    // обычный иней: острова, гуще к краю цели, к углам и кромкам
      float isl = smoothstep(0.38, 0.66, 0.65 * mkN1 + 0.35 * mkN2 + 0.25 * (1.0 - smoothstep(0.0, 0.6, V.r)) + 0.3 * mkCorner + 0.25 * mkEdge);
      float fr = isl * V.r * (0.75 + 0.25 * mkN2);
      mkAlb = mix(mkAlb, vec3(0.74, 0.82, 0.9), fr * 0.9); mkRough = mix(mkRough, 0.55, fr); mkMetal *= 1.0 - fr;
    }
#endif
#ifdef MK_V_DUST_SETTLED
    if (vMkN.y > 0.5) mkDu = max(mkDu, V.g * (0.75 + 0.25 * mkN1));
#endif
#ifdef MK_V_CONDENSATE_STREAK
    if (V.b > 0.004 && mkAn.y < 0.5) {    // потёки: колонка 5,5 см с длиной по хэшу; объём даёт долю высоты от верха цели
      float u = mkAn.x > 0.5 ? vMkR.z : vMkR.x, col = mkHash(vec3(floor(u * 18.0), 7.0, 3.0)), thr = 1.0 - (0.3 + 0.7 * col) * 0.9;
      float wet = step(0.55, col) * smoothstep(thr - 0.04, thr, V.b), tide = step(0.55, col) * (1.0 - smoothstep(0.0, 0.012, abs(V.b - thr)));
      mkAlb = mix(mkAlb, mkAlb * 0.72, wet * uMkVolK.x); mkAlb = mix(mkAlb, mkAlb * 0.45, tide * uMkVolK.x * 0.8); mkRough = mix(mkRough, 0.2, wet * uMkVolK.x);
    }
#endif
#if defined(MK_V_WALK_PATH) || defined(MK_V_BREACH_SWEEP)
    if (mkAn.y > 0.5 && V.a > 0.004) {
      if (V.a < 0.5) {                    // тропа: пыль и грязь стёрты, металл светлее и глаже
        float p = V.a * 2.0 * (0.6 + 0.4 * smoothstep(0.3, 0.7, mkN1));
        mkDu *= 1.0 - p; mkAlb = mix(mkAlb, mkAlb * 1.3 + 0.03, p * 0.7); mkRough = mix(mkRough, mkRough * 0.5, p); mkMetal = mix(mkMetal, max(mkMetal, 0.7), p * 0.6);
      } else {                            // выброс: крупа и иней штрихами вдоль направления, к стене гуще
        float dens = (V.a - 0.5) * 2.0; vec2 dir = uMkVolK.yz;
        float sh = mkHash(vec3(floor(dot(vMkR.xz, vec2(-dir.y, dir.x)) * 60.0), 1.0, 9.0));
        float grit = step(0.72, mkN2) * dens, streak = step(0.7, sh) * smoothstep(0.45, 0.75, mkN1 + 0.3 * sh) * dens;
        mkAlb = mix(mkAlb, vec3(0.06, 0.055, 0.05), grit * 0.8); mkAlb = mix(mkAlb, vec3(0.8, 0.83, 0.86), streak * 0.6); mkRough = mix(mkRough, 0.85, max(grit, streak));
      }
    }
#endif
  }
#endif
  mkAlb = mix(mkAlb, vec3(0.56, 0.54, 0.5), clamp(mkDu, 0.0, 0.85)); mkRough = mix(mkRough, 1.0, clamp(mkDu, 0.0, 1.0)); mkMetal *= 1.0 - clamp(mkDu, 0.0, 1.0);

  // ── грань среза: сердцевина в метрах мира ──
#ifdef MK_CUT
  if (vMkCut > 0.5) {
    vec3 cP = vMkP;
    vec3 cc = length(uMkCore) > 0.0 ? uMkCore : mkBase;
    float pat = 1.0;
    if (uMkCorePat > 0.5 && uMkCorePat < 1.5) pat = 0.82 + 0.18 * mkNoise(vec3(cP.x * 3.0, cP.y * 400.0, cP.z * 3.0));                       // сталь: штрихи
    else if (uMkCorePat < 2.5 && uMkCorePat > 1.5) pat = 0.72 + 0.28 * (0.5 + 0.5 * sin(length(cP.xy * vec2(1.0, 0.3)) * 90.0 + mkFbm(cP * 8.0) * 9.0)); // дерево
    else if (uMkCorePat < 3.5 && uMkCorePat > 2.5) pat = 0.65 + 0.45 * mkFbm(cP * 90.0);                                                     // вата
    else if (uMkCorePat > 3.5) pat = 0.8 + 0.2 * step(0.45, mkNoise(cP * 160.0));                                                            // поролон
    mkAlb = cc * pat; mkRough = uMkCoreRM.x; mkMetal = uMkCoreRM.y; mkTN = vec3(0.0, 0.0, 1.0); mkAO = 1.0;
  }
#endif
  if (uMkOff > 0.5) { mkAlb = uMkColor; mkRough = mix(uMkRough.x, uMkRough.y, 0.5); mkMetal = uMkMetal; mkTN = vec3(0.0, 0.0, 1.0); mkAO = 1.0; }
  mkAO *= mkSeam;
  diffuseColor.rgb = mkAlb * mix(1.0, mkSeam, 0.6);
`,gt=`
  {
    vec3 gIrr = vec3(0.0), gn = normalize(vMkN);
    for (int i = 0; i < ${$}; i++) {
      if (i >= uMkGlowN) break;
      vec3 L = uMkGlP[i].xyz - vMkR; float d2 = dot(L, L);
      if (d2 > 9.0) continue;
      vec3 l = L * inversesqrt(max(d2, 1e-4));
      // обёрнутый косинус: экран лежит в плоскости стены, и стена вокруг него иначе не получала бы ничего (ореол на панелях)
      float nl = clamp((dot(gn, l) + 0.35) / 1.35, 0.0, 1.0), el = 0.3 + 0.7 * max(dot(-l, uMkGlD[i]), 0.0), s = uMkGlP[i].w;
      gIrr += uMkGlC[i] * nl * el / (d2 + s * s) * (1.0 - smoothstep(4.0, 9.0, d2));
    }
    reflectedLight.directDiffuse += gIrr * BRDF_Lambert(diffuseColor.rgb);
  }`;function xt(t,a){Object.assign(t.uniforms,a.userData.mk),t.vertexShader=ht+t.vertexShader.replace("#include <worldpos_vertex>",pt),t.fragmentShader=Mt+t.fragmentShader.replace("#include <map_fragment>",vt).replace("#include <color_fragment>","").replace("#include <roughnessmap_fragment>","float roughnessFactor = mkRough;").replace("#include <metalnessmap_fragment>","float metalnessFactor = mkMetal;").replace("#include <normal_fragment_maps>","normal = mkPerturb(normal, mkQ0, mkQ1, mkS0, mkS1, normalize(mkTN));").replace("#include <aomap_fragment>",`#include <aomap_fragment>
  reflectedLight.indirectDiffuse *= mkAO; reflectedLight.indirectSpecular *= mkAO;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+gt).replace("#include <opaque_fragment>",_t+`
#include <opaque_fragment>`)}const _t=`
#ifdef MK_FOG
  {
    vec3 e = uMkEye, p = vMkR;
    // вне области пара (и точка, и середина луча) - ничего не считаем: на большей части комнаты пара нет
    float bm = max(mkBoxSoft(p.xz, uMkFogB), 0.7 * mkBoxSoft(mix(e.xz, p.xz, 0.5), uMkFogB));
    if (bm > 0.001) {
    float L = distance(p, e), h = max(uMkFog.y, 0.05);
    float y0 = max(e.y, 0.0), y1 = max(p.y, 0.0);
    float I = abs(y1 - y0) > 1e-3 ? h * (exp(-y0 / h) - exp(-y1 / h)) / (y1 - y0) : exp(-y0 / h);
    // ползёт: шум материала (уже посчитан) и две медленные волны по плану - без своего шума на точку (цена, сторож mat_cost)
    float cr = 0.6 + 0.35 * mkN1 + 0.3 * sin(p.x * 1.7 + uMkFog.w * 0.21) * sin(p.z * 1.3 - uMkFog.w * 0.16);
    float amt = clamp(1.0 - exp(-3.0 * uMkFog.x * I * L * bm * cr), 0.0, 0.85);
    vec3 irr = (reflectedLight.directDiffuse + reflectedLight.indirectDiffuse) / max(diffuseColor.rgb, vec3(0.04));
    // освещённость в three уже поделена на pi: x3 возвращает порядок; базовый тон - пар виден и в тени, но тускло
    vec3 fc = uMkFogC * (clamp(dot(irr, vec3(0.3333)), 0.0, 1.0) * 3.0 * 3.14159 * 0.35 + 0.05);
    outgoingLight = mix(outgoingLight, fc, amt);
    }
  }
#endif`;function wt(t){return"mk1:"+Object.keys(t).sort().map(a=>t[a]===""?a:a+"="+t[a]).join(",")}const yt={c:()=>ke([204,204,204,255],!0),n:()=>ke([128,128,255,255],!1),orm:()=>ke([255,140,0,255],!1)};function ke(t,a){const e=new $e(new Uint8Array(t),1,1,Ge);return e.colorSpace=a?Ke:Fe,e.needsUpdate=!0,e}function At(t,a){const e=t&&t.moods||{},n=t&&t.kitMood&&t.kitMood[a]||"warm_living";return{name:n,...e[n]||{tint:[1.05,1,.93],env:1,emerg:.12}}}const zt="watch";function _e(t,a){const e=a.on||{},n=Object.keys(e);if(n.length!==1)return"on: нужна ровно одна цель (деталь, проём, пол, потолок или стена)";const s=t.G||.5,[l,i,o]=t.size,m=a.span||[1,1],[r]=n,f=e[r],h=(u,k,b)=>Number.isInteger(u)&&u>=0&&u+k<=b+1e-6;if(r==="prefab"){const u=[1/0,1/0,1/0,-1/0,-1/0,-1/0],k=(c,x)=>{for(let g=0;g<3;g++)u[g]=Math.min(u[g],c[g]),u[g+3]=Math.max(u[g+3],x[g])};let b=null,d=0,M=!1;for(const c of t.statics)c.prefab===f&&c.kind!=="glass"&&k([c.x0,c.y0,c.z0],[c.x1,c.y1,c.z1]);for(const c of t.hatches||[])c.id===f&&(k([c.x0,-.02,c.z0],[c.x1,.02,c.z1]),M=!0);for(const c of t.parts)if(c.prefab===f){const x=Math.hypot(c.h[0],c.h[2]),g=c.yaw||0,A=g?x:c.h[0],R=g?x:c.h[2];k([c.p[0]-A,c.p[1]-c.h[1],c.p[2]-R],[c.p[0]+A,c.p[1]+c.h[1],c.p[2]+R]),b=c.id,d++}return u[3]>u[0]?{box:u,part:d===1?b:null,parts:d,hatch:M}:`prefab ${f}: в комнате нет`}if(r==="portal"){const u=t.portals.find(M=>M.id===f);if(!u)return`portal ${f}: в комнате нет`;const k=u.y0||0,b=.06;return{box:{W:[0,k,u.a0,b,u.y1,u.a1],E:[l-b,k,u.a0,l,u.y1,u.a1],S:[u.a0,k,0,u.a1,u.y1,b],N:[u.a0,k,o-b,u.a1,u.y1,o]}[u.side],wall:u.side}}if(r==="floor"||r==="ceiling"){if(!Array.isArray(f)||f.length!==2)return`${r}: [i, k]`;let[u,k]=f,[b,d]=m;if(a.to){const[c,x]=a.to;b=Math.abs(c-u)+1,d=Math.abs(x-k)+1,u=Math.min(u,c),k=Math.min(k,x)}if(!h(u,b,l/s)||!h(k,d,o/s))return`${r} ${JSON.stringify(f)}: вне комнаты`;const M=r==="floor"?0:i;return{box:[u*s,M-.06,k*s,(u+b)*s,M+.12,(k+d)*s],floor:r==="floor"}}if(r==="wall"){if(!f||!"WESN".includes(f.side)||!Array.isArray(f.at))return"цель на стене: сторона и клетка [по длине, по высоте]";const u="WE".includes(f.side)?o:l,[k,b]=f.at,[d,M]=m;if(!h(k,d,u/s)||!h(b,M,i/s))return`стена ${JSON.stringify(f)}: клетка за пределами`;const c=k*s,x=(k+d)*s,g=b*s,A=(b+M)*s,R=.08;return{box:{W:[0,g,c,R,A,x],E:[l-R,g,c,l,A,x],S:[c,g,0,x,A,R],N:[c,g,o-R,x,A,o]}[f.side],wall:f.side}}return`on: непонятная цель ${r}`}const He=["dust_settled","plain_frost","condensate_streak","walk_path","breach_sweep"];function Ct(t={},a=null,{areaInLoop:e=!1}={}){const n=Array.from({length:U},()=>new I(0,-100,0,0)),s=Array.from({length:U},()=>new I(-1,1,0,0)),l=Array.from({length:U},()=>new I(0,0,0,0));let i=0;const o=new Set;for(const m of t.traces||[]){const r=Ve.indexOf(m.kind);if(r<0||i>=U||!a||!e&&He.includes(m.kind))continue;const f=_e(a,m);if(typeof f=="string")continue;const[h,u,k,b,d,M]=f.box,c=m.dir||[1,0],x=Math.hypot(c[0],c[1]),g=(b-h)/2,A=(d-u)/2,R=(M-k)/2;n[i].set((h+b)/2,(u+d)/2,(k+M)/2,Math.max(g,A,R)),s[i].set(r,x?c[0]/x:0,x?c[1]/x:0,m.strength),l[i].set(g,A,R,ut.indexOf(m.age||zt)),i++,o.add(m.kind)}return{uMkTr:{value:n},uMkTrB:{value:s},uMkTrC:{value:l},uMkDust:{value:t.dust??0},count:i,kinds:[...o]}}function Rt(t={},a=null,{step:e=.125}={}){const n=(t.traces||[]).filter(d=>He.includes(d.kind));if(!n.length||!a)return null;const[s,l,i]=a.size,o=Math.ceil(s/e)+1,m=Math.ceil(l/e)+1,r=Math.ceil(i/e)+1,f=new Uint8Array(o*m*r*4);let h=0,u=[0,1];const k=[],b=(d,M)=>Math.max(0,Math.min(1,d/M));for(const d of n){const M=_e(a,d);if(typeof M=="string")continue;const[c,x,g,A,R,T]=M.box,S=(c+A)/2,_=(x+R)/2,z=(g+T)/2,p=[(A-c)/2,(R-x)/2,(T-g)/2];if(k.push(d.kind==="dust_settled"&&p[1]>.3?[c,_+p[1]*.4,g,A,R,T]:[c,x,g,A,R,T]),d.kind==="condensate_streak"&&(h=Math.max(h,d.strength)),d.kind==="breach_sweep"&&d.dir){const E=Math.hypot(d.dir[0],d.dir[1])||1;u=[d.dir[0]/E,d.dir[1]/E]}const v=Math.max(0,Math.floor((c-.02)/e)),y=Math.min(o-1,Math.ceil((A+.02)/e)),C=Math.max(0,Math.floor((x-.02)/e)),w=Math.min(m-1,Math.ceil((R+.02)/e)),N=Math.max(0,Math.floor((g-.02)/e)),P=Math.min(r-1,Math.ceil((T+.02)/e));for(let E=N;E<=P;E++)for(let O=C;O<=w;O++)for(let W=v;W<=y;W++){const ae=[W*e,O*e,E*e],K=[ae[0]-S,ae[1]-_,ae[2]-z];let V=1e9;for(let L=0;L<3;L++)Math.abs(K[L])>p[L]+e?V=-1:p[L]>.15&&(V=Math.min(V,p[L]-Math.abs(K[L])));if(V<0)continue;const D=V>1e8?1:b(V+e*.5,.12),we=((E*m+O)*o+W)*4,oe=(L,ne)=>{f[we+L]=Math.max(f[we+L],Math.round(255*Math.max(0,Math.min(1,ne))))};if(d.kind==="plain_frost")oe(0,d.strength*D);else if(d.kind==="dust_settled")p[1]>.3&&K[1]<p[1]*.4||oe(1,d.strength*D);else if(d.kind==="condensate_streak")oe(2,p[1]-K[1]<=2*p[1]?1-(p[1]-K[1])/(2*p[1]):0);else if(d.kind==="walk_path")oe(3,.5*d.strength*D);else if(d.kind==="breach_sweep"){const L=(K[0]*u[0]+K[2]*u[1])/Math.max(Math.abs(u[0])*p[0]+Math.abs(u[1])*p[2],.01),ne=Math.min(1,Math.max(0,(L+1)/2));oe(3,.5+.5*d.strength*D*ne*ne*(3-2*ne))}}}return{data:f,nx:o,ny:m,nz:r,step:e,wetK:h,bdir:u,boxes:k.slice(0,kt),kinds:[...new Set(n.map(d=>d.kind))]}}const Ce={phone:{size:512,tri:!1,aniso:2,bolt:"quad",shadowLamps:2},desktop:{size:1024,tri:!0,aniso:8,bolt:"quad",shadowLamps:2},high:{size:1024,tri:!0,aniso:16,bolt:"quad",shadowLamps:2},cine:{size:1024,tri:!0,aniso:16,bolt:"solid",shadowLamps:3}},be=t=>new Q(t),he=new Map,ge=new Set;function pe(t,a,e,n,s){const l=`${a}:${e}:${n}`;if(he.has(l))return he.get(l);const i=We.sets[a],o=i&&i.files.find(r=>r.size===e&&r.kind===n),m={value:yt[n]()};if(o&&typeof Image<"u"){const r=new Promise(f=>{const h=new Image;h.decoding="async",h.onload=()=>{const u=new Ye(h);u.colorSpace=n==="c"?Ke:Fe,u.wrapS=u.wrapT=et,u.anisotropy=s,u.needsUpdate=!0;const k=m.value;m.value=u,k.dispose(),f(!0)},h.onerror=()=>f(!1),h.src=t+o.path});ge.add(r),r.then(()=>ge.delete(r))}return he.set(l,m),m}function Tt({tier:t="desktop",size:a=null,touch:e=[],base:n="",kit:s="",state:l=null,room:i=null,heavy:o=!1}={}){const m=Ce[t]||Ce.desktop,r={uRoomMin:{value:new G(0,0,0)},uRoomMax:{value:a?new G(...a):new G(1e3,1e3,1e3)}},f={value:Array.from({length:xe},(p,v)=>e[v]?new I(e[v][0],e[v][1],e[v][2],e[v][3]||.35):new I(0,-100,0,0))},h={value:0},{count:u,kinds:k,...b}=Ct(l||{},i,{areaInLoop:o});b.uMkGlowN={value:0},b.uMkGlP={value:Array.from({length:$},()=>new I)},b.uMkGlD={value:Array.from({length:$},()=>new G(0,0,1))},b.uMkGlC={value:Array.from({length:$},()=>new G)};const d=o?Object.fromEntries([["MK_TRACES",String(U)],...Ve.map(p=>["MK_K_"+p.toUpperCase(),""])]):u?Object.fromEntries([["MK_TRACES",String(u)],...k.map(p=>["MK_K_"+p.toUpperCase(),""])]):{},M=o?null:Rt(l||{},i,{step:t==="phone"?.25:.125});let c=null;if(M){c=new je(M.data,M.nx,M.ny,M.nz),c.format=Ge,c.type=Xe,c.minFilter=c.magFilter=Je,c.wrapS=c.wrapT=c.wrapR=Ze,c.unpackAlignment=1,c.needsUpdate=!0,d.MK_VOL="";for(const p of M.kinds)d["MK_V_"+p.toUpperCase()]="";b.uMkVol={value:c},b.uMkVolS={value:new G((M.nx-1)*M.step,(M.ny-1)*M.step,(M.nz-1)*M.step)},b.uMkVolK={value:new I(M.wetK,M.bdir[0],M.bdir[1],0)},d.MK_VOLN=String(M.boxes.length),b.uMkVolB0={value:M.boxes.map(p=>new G(p[0]-.15,p[1]-.15,p[2]-.15))},b.uMkVolB1={value:M.boxes.map(p=>new G(p[3]+.15,p[4]+.15,p[5]+.15))}}const x=l&&l.air&&l.air.fog&&i?l.air.fog:null,g=x?_e(i,{on:x.on,to:x.to,span:x.span}):null;if(g&&typeof g!="string"){const[p,,v,y,,C]=g.box;d.MK_FOG="",b.uMkFog={value:new I(x.k??.5,x.h??.35,0,0)},b.uMkFogB={value:new I(p,v,y,C)},b.uMkFogC={value:new Q(x.color||"#b9c6d2").convertSRGBToLinear()},b.uMkEye={value:new G(p,1.2,v)}}const A=new Map,R=[];function T(p,{flat:v=!1,cut:y=!1,vertex:C=!1}={}){const w=p.def;if(w.class==="glow"){const D=Qe(w.color,w.power);return D.userData.mkName=p.name,D}if(w.class==="glass"){const D=new ye({color:w.color,roughness:w.rough[0],metalness:0,transparent:!0,opacity:.35,depthWrite:!1});return D.userData.mkName=p.name,D}const N=We.sets[w.set],P=F.cores[w.core],E=w.wear&&w.wear.under?J(F,w.wear.under).def:null,O={};w.class==="paint"&&(O.MK_PAINT=""),v&&(O.MK_FLAT=""),y&&(O.MK_CUT=""),m.tri&&(O.MK_TRI=""),Object.assign(O,d);const W=w.wear||{},ae={uMkC:pe(n,w.set,m.size,"c",m.aniso),uMkN:pe(n,w.set,m.size,"n",m.aniso),uMkORM:pe(n,w.set,m.size,"orm",m.aniso),uMkTile:{value:N.tile},uMkColor:{value:be(w.color)},uMkRough:{value:new de(w.rough[0],w.rough[1])},uMkMetal:{value:w.metal},uMkNormal:{value:w.normal??1},uMkTint:{value:w.tint?1:0},uMkMean:{value:N.mean||.6},uMkContrast:{value:w.contrast??.6},uMkAOk:{value:w.ao??1},uMkWear:{value:new I(W.edge||0,W.floor||0,W.corner||0,W.touch||0)},uMkUnder:{value:be(E?E.color:"#000000")},uMkUnderRM:{value:new de(E?E.rough[0]:.5,E?E.metal:0)},uMkCore:{value:P.color?be(P.color):new Q(0,0,0)},uMkCoreRM:{value:new de(P.rough,P.metal)},uMkCorePat:{value:bt[P.pattern]||0},uRoomMin:r.uRoomMin,uRoomMax:r.uRoomMax,uMkTouch:f,uMkOff:h,...b},K=new ye({color:16777215,roughness:1,metalness:1,vertexColors:C});K.defines=O,K.userData.mk=ae,K.userData.mkName=p.name,K.userData.mkKey=p.key,K.onBeforeCompile=D=>xt(D,K);const V=wt(O);return K.customProgramCacheKey=()=>V,R.push(K),K}function S(p,{cut:v=!1,vertex:y=!1}={}){const C=(v?"cut|":"body|")+(y?"v|":"")+p;if(A.has(C))return A.get(C);const w=J(F,p);if(!w)throw new Error("matkit: нет материала "+p);const N=T(w,{cut:v&&w.def.class!=="glow"&&w.def.class!=="glass",vertex:y&&w.def.class!=="glow"&&w.def.class!=="glass"});return A.set(C,N),N}const _={};for(const p of[...Object.keys(F.aliases),...Object.keys(F.materials)]){const v=J(F,p);v&&v.def.class!=="glow"&&(_[p]=["mk_"+v.name,new Q(v.def.color).getHex()])}for(const[p,v]of Object.entries(F.materials))for(const y of Object.keys(v.variants||{})){const C=J(F,p+":"+y);C.def.class!=="glow"&&(_[p+":"+y]=["mk_"+p,new Q(C.def.color).getHex()])}function z(p=null){const v={};for(const y of p||Object.keys(F.materials)){const C=J(F,y);C.def.class!=="glow"&&(v["mk_"+y]=T(C,{flat:!0,vertex:C.def.class!=="glass"}))}return v}return{tier:t,cfg:m,material:S,tints:_,levelMats:z,mood:At(F,s),state:l||{},traceN:u,ready:()=>Promise.all([...ge]),setOff(p){h.value=p?1:0},fog:!!b.uMkFog,airFrame(p,v){b.uMkFog&&p&&(b.uMkEye.value.set(p[0],p[1],p[2]),b.uMkFog.value.w=v)},setGlow(p){const v=(p||[]).slice(0,$);return b.uMkGlowN.value=v.length,v.forEach((y,C)=>{b.uMkGlP.value[C].set(y.p[0],y.p[1],y.p[2],y.size),b.uMkGlD.value[C].set(...y.n),b.uMkGlC.value[C].set(...y.c)}),v.length},glowCount:()=>b.uMkGlowN.value,names:()=>[...A.keys()],dispose(){for(const p of R)p.dispose();c&&c.dispose()}}}const Re="drift.station/0";function qe(t,a){const e={},n=[];(!a||a.schema!==Re)&&n.push(`схема: ждём ${Re}`);for(const[r,f]of Object.entries(a&&a.materials||{})){const h=J(t,f);h?h.def.class==="glow"?n.push(`${r}: ${f} светится - огни корпуса не здесь (этап 3)`):e[r]=h:n.push(`${r}: нет в библиотеке ${f}`)}const s=a&&a.sheathing;s&&((!["wall","ceil","floor"].includes(s.key)||!(a.materials||{})[s.key])&&n.push("обшивка: ключ листа - стена, потолок или пол, и он есть в таблице материалов"),s.width>=.3&&s.width<=3||n.push("обшивка: ширина ряда 0,3..3 м"),(!Array.isArray(s.sizes)||!s.sizes.length||!s.sizes.every(r=>r>=.3&&r<=4))&&n.push("обшивка: длины листов 0,3..4 м"),s.gap>0&&s.gap<=.05||n.push("обшивка: шов 0..0,05 м"),s.minW>0&&s.minW<=s.width||n.push("обшивка: наименьший лист от 0 до ширины ряда"),(!Array.isArray(s.roofs)||!s.roofs.length)&&n.push("обшивка: список крыш кольца пуст"),s.under&&!(s.under<=.05&&(a.materials||{})[s.underKey])&&n.push("обшивка: подложка до 0,05 м, её ключ - из таблицы материалов"));const l=a&&a.details,i=r=>Array.isArray(r)&&r.length===3&&r.every(Number.isFinite);if(l){for(const r of["rail","cable","clamp","frame","lid","handle","body","wheel"])l.keys&&(a.materials||{})[l.keys[r]]||n.push(`детали: ключ детали ${r} не из таблицы материалов`);for(const r of l.cables||[])(!i(r.from)||!i(r.to)||!(r.r>0&&r.r<=.1)||!(r.step>=.2))&&n.push(`детали: трасса ${r.id} - концы, радиус до 0,1 м, шаг хомутов от 0,2 м`);for(const r of[...l.handrails||[],...l.hatches||[],...l.valves||[]])i(r.at)||n.push(`детали: ${r.id} - место из трёх чисел`)}const o=a&&a.units;if(o)for(const r of["mli","strap","block","fin","tank","tankAlt","band","pipe","radiator","frame","strut","feed"])(a.materials||{})[o[r]]||n.push(`агрегаты: ключ ${r} не из таблицы материалов`);const m=a&&a.gate;if(m)for(const[r,f]of Object.entries(m.cams||{}))Number.isInteger(f)&&f>=1||n.push(`ворота: порог вида ${r} - целое от 1`);for(const[r,f]of(a&&a.touch||[]).entries())(!Array.isArray(f.at)||f.at.length!==3||!f.at.every(Number.isFinite))&&n.push(`touch[${r}].at: [x, y, z]`),f.r>0&&f.r<=2||n.push(`touch[${r}].r: 0..2 м`);return{map:e,bad:n}}function Nt(t,a){const{map:e}=qe(t,a),n={};for(const[s,l]of Object.entries(e))n[s]=["mk_"+l.name,l.def.color];return n}const Ue={plate:.04,windowK:.25};function j(t,a,e,n=0,s=0){const l=new Le,i=Math.max(0,Math.min(e,t/2-1e-4,a/2-1e-4)),o=n-t/2,m=s-a/2;return l.moveTo(o+i,m),l.lineTo(o+t-i,m),l.quadraticCurveTo(o+t,m,o+t,m+i),l.lineTo(o+t,m+a-i),l.quadraticCurveTo(o+t,m+a,o+t-i,m+a),l.lineTo(o+i,m+a),l.quadraticCurveTo(o,m+a,o,m+a-i),l.lineTo(o,m+i),l.quadraticCurveTo(o,m,o+i,m),l.userData={r:i},l}const St=Math.PI/5,Pt=(t,a)=>a>1?at(t,St):t;function Ot(t,a,{band:e=.09,depth:n=.07,seg:s=6,r:l=null}={}){const i=l===null?Math.max(Ue.windowK*a,.08):l,o=j(t+2*e,a+2*e,i+e*.8),m=j(t,a,i);o.holes.push(m);const r=Pt(new Ae(o,{depth:n,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:s>3?3:1,curveSegments:s}),s),f=j(t+.02,a+.02,i+.01),h=j(t-.02,a-.02,Math.max(.01,i-.01));f.holes.push(h);const u=new Ae(f,{depth:n+.012,bevelEnabled:!1,curveSegments:s}),k=new tt((()=>{const c=new Le;return c.moveTo(-t/2,-a/2),c.lineTo(t/2,-a/2),c.lineTo(t/2,a/2),c.lineTo(-t/2,a/2),c.lineTo(-t/2,-a/2),c.holes.push(j(t,a,i)),c})(),s),b=[],d=Math.max(8,Math.round((t+a)*2/.22)),M=j(t+e,a+e,i+e*.4).getSpacedPoints(d);for(let c=0;c<d;c++)b.push([M[c].x,M[c].y]);return{frame:r,seal:u,cornerFill:k,bolts:b,depth:n,r:i}}function Te(t,a,e=10){const n=new De(t,Math.max(.001,a-2*t),4,e);return n.index?n.toNonIndexed():n}const ee={plate:.006,bevel:.0026,minV:.2},Ne=["vent","fit","label","screen"],Y=["pocket","quarter","toggle","touch"],Et=8,Z=t=>{let a=2166136261;for(let e=0;e<t.length;e++)a^=t.charCodeAt(e),a=Math.imul(a,16777619);return(a>>>0)/4294967296},te={W:["x",1,"z","y"],E:["x",-1,"z","y"],S:["z",1,"x","y"],N:["z",-1,"x","y"],F:["y",1,"x","z"],C:["y",-1,"x","z"]};function X(t,a,e,n,s,l,i){const[o,m,r,f]=te[t.side],h={x:t.x,y:t.y,z:t.z}[o],u={},k=h+m*l,b=h+m*i;return u[o+"0"]=Math.min(k,b),u[o+"1"]=Math.max(k,b),u[r+"0"]=a,u[r+"1"]=e,u[f+"0"]=n,u[f+"1"]=s,u}const re=(t,a,e,n)=>t.slab(a,e.x0,e.y0,e.z0,e.x1,e.y1,e.z1,n);function Gt(t,a,e,n){const[s,l,i,o]=te[t.side],m={x:t.x,y:t.y,z:t.z}[s],r={x:0,y:0,z:0};return r[i]=a,r[o]=e,r[s]=m+l*n,[r.x,r.y,r.z]}function Kt(t){const[a,e]=te[t.side];return[a==="x"?e:0,a==="y"?e:0,a==="z"?e:0]}function se(t,a,e,n,s){const[l,i,o,m]=te[a.side],r={x:a.x,y:a.y,z:a.z}[l],f={x:new G(1,0,0),y:new G(0,1,0),z:new G(0,0,1)},h=f[o].clone(),u=f[m].clone(),k=f[l].clone().multiplyScalar(i);k.clone().cross(h).dot(u)<0&&h.negate();const b={x:0,y:0,z:0};b[o]=e,b[m]=n,b[l]=r+i*s;const d=t.index?t.toNonIndexed():t.clone();return d.applyMatrix4(new ve().makeBasis(h,u,k).setPosition(b.x,b.y,b.z)),d}const Ft=["wall","ceil","floor"];function Se(t){const a={};for(const e of Ft)t[e]&&(a["mk_plate_"+e]=["mk_plate_"+e,t[e][1]]);return a}function Dt(t,a){const[e,n,s,l]=te[t.side],i=ee.plate,o=ee.bevel,m=n>0?a[e+"0"]:a[e+"1"],r=a[s+"0"],f=a[s+"1"],h=a[l+"0"],u=a[l+"1"],k=(_,z,p)=>{const v={x:0,y:0,z:0};return v[s]=_,v[l]=z,v[e]=m+n*p,[v.x,v.y,v.z]},b=[k(r,h,0),k(f,h,0),k(f,u,0),k(r,u,0)],d=[k(r+o,h+o,i),k(f-o,h+o,i),k(f-o,u-o,i),k(r+o,u-o,i)],M=[[d[0],d[1],d[2],d[3]],[b[0],b[1],d[1],d[0]],[b[1],b[2],d[2],d[1]],[b[2],b[3],d[3],d[2]],[b[3],b[0],d[0],d[3]]],c=[],x=[],g={x:0,y:0,z:0};g[e]=n;const A=(_,z)=>[_[0]-z[0],_[1]-z[1],_[2]-z[2]],R=(_,z)=>[_[1]*z[2]-_[2]*z[1],_[2]*z[0]-_[0]*z[2],_[0]*z[1]-_[1]*z[0]],T=[(d[0][0]+d[2][0])/2,(d[0][1]+d[2][1])/2,(d[0][2]+d[2][2])/2];for(const _ of M){let z=R(A(_[1],_[0]),A(_[2],_[0]));const p=[(_[0][0]+_[2][0])/2,(_[0][1]+_[2][1])/2,(_[0][2]+_[2][2])/2],v=A(p,[T[0]-g.x*i,T[1]-g.y*i,T[2]-g.z*i]);let y=[0,1,2,0,2,3];z[0]*v[0]+z[1]*v[1]+z[2]*v[2]<0&&(y=[0,2,1,0,3,2],z=z.map(w=>-w));const C=Math.hypot(...z)||1;for(const w of y)c.push(..._[w]),x.push(z[0]/C,z[1]/C,z[2]/C)}const S=new Be;return S.setAttribute("position",new me(c,3)),S.setAttribute("normal",new me(x,3)),S}function Pe(t,a,e,n,s,l){const i=Math.max(0,Math.min(s,(a-t)/2-1e-4,(n-e)/2-1e-4)),o=[],m=[[a-i,e+i,-Math.PI/2],[a-i,n-i,0],[t+i,n-i,Math.PI/2],[t+i,e+i,Math.PI]];for(const[r,f,h]of m)for(let u=0;u<=l;u++){const k=h+u/l*Math.PI/2;o.push([r+i*Math.cos(k),f+i*Math.sin(k)])}return o}function Lt(t,a,{r:e=Ue.plate,seg:n=2}={}){const[s,l,i,o]=te[t.side],m=ee.plate,r=ee.bevel*1.6,f=l>0?a[s+"0"]:a[s+"1"],h=a[i+"0"],u=a[i+"1"],k=a[o+"0"],b=a[o+"1"],d=(N,P,E)=>{const O={x:0,y:0,z:0};return O[i]=N,O[o]=P,O[s]=f+l*E,new G(O.x,O.y,O.z)},M=Pe(h,u,k,b,e,n).map(([N,P])=>d(N,P,0)),c=Pe(h+r,u-r,k+r,b-r,Math.max(.005,e-r),n).map(([N,P])=>d(N,P,m)),x=(h+u)/2,g=(k+b)/2,A=d(x,g,m);d(x,g,m+1);const R=[],T=M.length;for(let N=0;N<T;N++){const P=(N+1)%T;R.push([A,c[N],c[P]],[M[N],M[P],c[P]],[M[N],c[P],c[N]])}const S=[],_=[],z=new G,p=new G,v=new G,y=new G,C=new G;for(let[N,P,E]of R){v.crossVectors(z.subVectors(P,N),p.subVectors(E,N)).normalize(),y.copy(N).add(P).add(E).divideScalar(3),C.subVectors(y,d(x,g,-1)),v.dot(C)<0&&([P,E]=[E,P],v.negate());for(const O of[N,P,E])S.push(O.x,O.y,O.z),_.push(v.x,v.y,v.z)}const w=new Be;return w.setAttribute("position",new me(S,3)),w.setAttribute("normal",new me(_,3)),w}function Bt(t,a,e,n,s){const l=e.x1-e.x0,i=e.y1-e.y0,o=e.z1-e.z0,m=(e.x0+e.x1)/2,r=(e.y0+e.y1)/2,f=(e.z0+e.z1)/2,h=s==="phone"?Dt(n,e):Lt(n,e),u=h.attributes.position.count,k=new Float32Array(u*3),b=new Float32Array(u*3);for(let d=0;d<u;d++)k.set([l/2,i/2,o/2],d*3),b.set([m,r,f],d*3);h.setAttribute("aMkHalf",new ze(k,3)),h.setAttribute("aMkMid",new ze(b,3)),t.add("mk_plate_"+a,h)}function It(t,{vertical:a=!1,small:e=!1}={}){const n=(l,i,o,m,r,f=0,h=0,u=0)=>({role:l,mat:i,g:new ce(o,m,r).translate(f,h,u+r/2)});let s;if(t==="pocket"){if(s=[n("grip","steelDark",.13,.055,.0035,0,0,-.003),n("body","steel",.142,.01,.008,0,.0325),...[-1,1].map(l=>n("body","steel",.006,.055,.004,l*.068,0))],a)for(const l of s)l.g.rotateZ(-Math.PI/2)}else if(t==="quarter")s=[{role:"body",mat:"steel",g:new ie(.026,.026,.004,16).rotateX(Math.PI/2).translate(0,0,.002)},{role:"wing",mat:"steelDark",g:new ce(.054,.012,.016).translate(0,0,.012).rotateZ(Math.PI/4)}];else if(t==="toggle"){const l=new ce(.012,.012,.06).translate(0,0,.03).rotateX(-.45).translate(0,-.02,.006),i=new ce(.024,.024,.012).translate(0,0,.06).rotateX(-.45).translate(0,-.02,.006);s=[n("body","steelDark",.1,.14,.006),{role:"lever",mat:"steel",g:l},{role:"lever",mat:"steel",g:i},...[-1,1].map(o=>n("guard","steel",.008,.11,.066,o*.037,-.005,.006)),n("guard","steel",.082,.008,.008,0,.046,.064)]}else if(t==="touch")s=[n("body","steelDark",.12,.19,.006),...[-1,1].flatMap(m=>[n("touch","steel",2*.037+2*.004,2*.004,.0015,0,.03+m*.037,.006),n("touch","steel",2*.004,2*.037,.0015,m*.037,.03,.006)]),{role:"button",mat:"steel",g:new ie(.016,.016,.012,16).rotateX(Math.PI/2).translate(0,-.058,.012)}];else return[];if(e)for(const l of s)l.g.scale(.6,.6,.6);return s}function Wt(t,a=0,e=.35){if(!"WESN".includes(t.side)||t.hull)return null;if(Z(t.id+":"+a)>=e)return t.v0<=1.6&&e>0&&Z(t.id+"&"+a)<.3?Y[Math.floor(Z(t.id+"%"+a)*Y.length)]:null;const s=Ne[Math.floor(Z(t.id+"#"+a)*Ne.length)];return s==="screen"&&t.v0<1.2?"label":s==="fit"&&t.v0>1.6?"vent":s==="fit"?Y[Math.floor(Z(t.id+"%"+a)*Y.length)]:s}function Vt(t,{tiles:a=[],open:e=new Set,dado:n=.9,seed:s=0,density:l=.35,screens:i=null,keepOpen:o=!1,gap:m=.01,tier:r="desktop",keyOf:f=null,oldHandle:h=!1,small:u=!1}={}){const k=ee.plate,b=m,d={plates:0,vent:0,label:0,screen:0,pocket:0,quarter:0,toggle:0,touch:0,emit:[]};let M=0;for(const c of a){if(c.hull||e.has(c.id)&&!o)continue;const x="WESN".includes(c.side),g=x?Math.max(c.v0,n+.03):c.v0,A=c.v1;if(A-g<ee.minV)continue;const R=f?f(c):x?"wall":c.side==="C"?"ceil":"floor";Bt(t,R,X(c,c.u0+b,c.u1-b,g+b,A-b,0,k),c,r),d.plates++;const T=x&&g===c.v0?Wt(c,s,l):null;if(!T)continue;const S=(c.u0+c.u1)/2,_=(g+A)/2,z=c.u1-c.u0-.16,p=A-g-.16;if(T==="vent"){re(t,"steelDark",X(c,S-z/2+.03,S+z/2-.03,_-p*.3,_+p*.3,k-.004,k+.001),{bevel:0});for(let v=0;v<5;v++){const y=_-p*.3+(v+.5)*p*.6/5;re(t,"steel",X(c,S-z/2+.04,S+z/2-.04,y-.009,y+.009,k,k+.012),{bevel:0})}for(const v of[-1,1])re(t,"steel",X(c,S+v*(z/2-.015)-.015,S+v*(z/2-.015)+.015,_-p*.32,_+p*.32,k,k+.016),{bevel:0})}else if(Y.includes(T)&&h){d.handle=(d.handle||0)+1;const v=S+z*.35,y=Te(.012,.26,10),C=Te(.009,.05,8).rotateX(Math.PI/2);t.add("steel",se(y,c,v,_,k+.042));for(const w of[-1,1])t.add("steelDark",se(C.clone().translate(0,w*.1,.02),c,v,_,k));continue}else if(Y.includes(T)){const v=T==="pocket"?[[S+z*.3,_]]:T==="quarter"?[-1,1].map(y=>[S+y*(z/2-.035),_+p/2-.035]):[[S,_]];for(const[y,C]of v)for(const w of It(T,{small:u}))t.add(w.mat,se(w.g,c,y,C,k))}else if(T==="label"){const v=c.u0+.12+.11,y=A-.12-.05,C=Z(c.id+"c")<.5?"yellow":"white";re(t,C,X(c,v-.11,v+.11,y-.045,y+.045,k,k+.003),{bevel:0});for(const w of[-1,1])re(t,"steelDark",X(c,v+w*.09-.006,v+w*.09+.006,y-.006,y+.006,k+.003,k+.006),{bevel:0})}else if(T==="screen"&&i){const v=Math.min(.34,z),y=Math.min(.2,p),C=Ot(v,y,{band:.025,depth:.02,r:.02,seg:3});t.add("steelDark",se(C.frame,c,S,_,k)),t.add("steelDark",se(C.cornerFill,c,S,_,k+.008)),t.add("mk_screen",i.quad(c,S,_,v,y,k+.01,M++%Et)),d.emit.push({kind:"screen",p:Gt(c,S,_,k+.012),n:Kt(c),w:v,h:y})}else continue;d[T]++}return d}const Ht=t=>{let a=2166136261;for(let e=0;e<t.length;e++)a^=t.charCodeAt(e),a=Math.imul(a,16777619);return(a>>>0)/4294967296};function fe(t,a,e){let n=[[t,a]];for(const[s,l]of e)n=n.flatMap(([i,o])=>l<=i||s>=o?[[i,o]]:[[i,Math.min(o,s)],[Math.max(i,l),o]].filter(([m,r])=>r-m>1e-6));return n}function qt(t=le,a,e=q){const n=a.width,s=a.sizes,l=a.minW,i=[],o=(m,r,f,h,u,k,b,d)=>{let M=k,c=0;for(;M<b-1e-6;){const x=c===0&&r%2?s[0]/2:s[Math.floor(Ht(`${m}:${r}:${f}:${c}`)*s.length)],g=b-(M+x)<l?b:Math.min(b,M+x);g-M>=l&&i.push({id:`${m}.${r}.${f}.${c}`,side:"F",x:0,y:d+(a.under||0),z:0,u0:h,u1:u,v0:M,v1:g}),c++,M=g}};for(const[m,r,f,h,u,k]of t){if(!(a.roofs||[]).includes(m))continue;let b=0;for(let d=r;d<f-1e-6;d+=n,b++){const M=f-(d+n)<l?f:Math.min(f,d+n);if(M-d<l)continue;if((e?fe(d,M,[[e.x0,e.x1]]):[[d,M]]).forEach(([x,g],A)=>{g-x>=l&&o(m,b,"o"+A,x,g,h,u,k)}),e&&d<e.x1&&M>e.x0){const x=Math.max(d,e.x0),g=Math.min(M,e.x1);g-x>=l&&fe(h,u,[[e.z0,e.z1]]).forEach(([A,R],T)=>o(m,b,"c"+T,x,g,A,R,k))}}}return i}function Ut(t,a,e){for(const[s,l,i,o,m,r]of le){if(!(a.roofs||[]).includes(s)||!a.under)continue;const f=l+.01,h=i-.01,u=o+.01,k=m-.01,b=e?fe(f,h,[[e.x0,e.x1]]):[[f,h]];for(const[d,M]of b)t.slab(a.underKey,d,r,u,M,r+a.under,k,{bevel:0});if(e&&f<e.x1&&h>e.x0)for(const[d,M]of fe(u,k,[[e.z0,e.z1]]))t.slab(a.underKey,Math.max(f,e.x0),r,d,Math.min(h,e.x1),r+a.under,M,{bevel:0})}}function $t(t,a,{tier:e="desktop"}={}){const n=qt(le,a,q);return Ut(t,a,q),{...Vt(t,{tiles:n,density:0,gap:a.gap,tier:e,keyOf:()=>a.key}),tiles:n.length}}const H={r:.016,h:.075,post:.028},Oe={h:.03},Me={s:.6,rim:.05,t:.02};function Ee(t,a,e,n,s,l,i,o){const m=Math.max(2,Math.round(i/.4)+1),r=l==="x"?[1,0]:[0,1],f=d=>[e+r[0]*(d-i/2),s+r[1]*(d-i/2)];for(let d=0;d<m;d++){const[M,c]=f(i*d/(m-1));t.box(a,M,n+H.h/2,c,H.post,H.h,H.post,{bevel:0})}const[h,u]=f(0),[k,b]=f(i);t.pipe(a,[h,n+H.h,u],[k,n+H.h,b],H.r,{seg:6}),o.push({kind:"handrail",at:[e,n+H.h,s]})}function jt(t,a,e,n,s,l,i){t.pipe(a.cable,e,n,s,{seg:6});const o=Math.hypot(n[0]-e[0],n[1]-e[1],n[2]-e[2]),m=Math.max(1,Math.floor(o/l));for(let r=0;r<=m;r++){const f=r/m,h=[e[0]+(n[0]-e[0])*f,e[1]+(n[1]-e[1])*f,e[2]+(n[2]-e[2])*f],u=Math.abs(n[0]-e[0])>Math.abs(n[2]-e[2]);t.box(a.clamp,h[0],h[1],h[2],u?Oe.h:s*2+.02,s*2+.02,u?s*2+.02:Oe.h,{bevel:0}),i.push({kind:"clamp",at:h})}}function Xt(t,a,e,n,s,l){const i=Me.s,o=Me.rim,m=Me.t;for(const[r,f,h,u]of[[e,s-i/2+o/2,i,o],[e,s+i/2-o/2,i,o],[e-i/2+o/2,s,o,i-2*o],[e+i/2-o/2,s,o,i-2*o]])t.box(a.frame,r,n+m/2,f,h,m,u,{bevel:0});t.box(a.lid,e,n+m*.35,s,i-2*o,m*.7,i-2*o,{bevel:0}),t.pipe(a.handle,[e-.1,n+m+.03,s],[e+.1,n+m+.03,s],.01,{seg:5});for(const r of[-1,1])t.box(a.handle,e+r*.1,n+m+.015,s,.015,.03,.015,{bevel:0});for(const[r,f]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.box(a.frame,e+r*(i/2-o/2),n+m+.004,s+f*(i/2-o/2),.02,.008,.02,{bevel:0});l.push({kind:"hatch",at:[e,n+m,s]})}function Jt(t,a,e,n,s,l){t.add(a.body,new ie(.055,.055,.14,10),t.mtx(e,n+.02,s)),t.pipe(a.body,[e,n+.09,s],[e,n+.17,s],.012,{seg:6}),t.add(a.wheel,new Ie(.075,.011,5,14),t.mtx(e,n+.17,s,Math.PI/2,0,0)),l.push({kind:"valve",at:[e,n+.17,s]})}function Zt(t,a,e){const n=[],s=Object.fromEntries(le.map(o=>[o[0],o[5]+(e?(e.under||0)+.006:0)])),l=Object.fromEntries(le.map(o=>[o[0],o]));for(const o of a.cables||[])jt(t,a.keys,o.from,o.to,o.r,o.step,n);for(const o of a.handrails||[])Ee(t,a.keys.rail,o.at[0],o.at[1],o.at[2],o.ax,o.len,n);const i=a.roofRails;if(i)for(const o of i.roofs){const[,m,r,f,h]=l[o],u=s[o],k=h-f>=r-m,[b,d,M,c]=k?[f,h,m,r]:[m,r,f,h];for(const x of[M+i.inset,c-i.inset])for(let g=b+i.step/2;g<d-i.len/2;g+=i.step){const[A,R]=k?[x,g]:[g,x];q&&A>q.x0-.5&&A<q.x1+.5&&R>q.z0-.5&&R<q.z1+.5||Ee(t,a.keys.rail,A,u,R,k?"z":"x",i.len,n)}}for(const o of a.hatches||[])Xt(t,a.keys,o.at[0],o.roof?s[o.roof]:o.at[1],o.at[2],n);for(const o of a.valves||[])Jt(t,a.keys,o.at[0],o.at[1],o.at[2],n);return n}function Qt(t){const a=[];return{anchors:a,cover(e,n,s,l,i,o,m,r){if(r){e.box(t.mli,n,s+o/2,l,i,o,m);for(const f of[-1,1])e.box(t.strap,n+f*i*.3,s+o/2,l,.05,o+.012,m+.012,{bevel:0})}else{e.box(t.block,n,s+o*.4,l,i,o*.8,m,{bevel:0});const f=Math.max(4,Math.round(i/.09));for(let h=0;h<f;h++)e.box(t.fin,n-i/2+(h+.5)*i/f,s+o*.8+.05,l,.012,.1,m-.04,{bevel:0})}},tank(e,n,s,l,i,o,m){const r=i*.72,f=Math.max(.6,Math.min(i*1.3,4.6-2*r));e.add(o%2?t.tankAlt:t.tank,new De(r,f,6,16),e.mtx(n,s,l,Math.PI/2,0,0));for(const h of[-f/2,0,f/2])e.add(t.band,new Ie(r+.015,.045,5,24),e.mtx(n,s,l+h));for(const h of[-f/2,f/2])e.box(t.band,(m+n-r)/2,s,l+h,n-r-m+.1,.2,.12,{bevel:0});e.pipe(t.pipe,[n-r*.5,s+r*.85,l],[m,s+r*.85,l],.05,{seg:6}),e.add(t.pipe,new ie(.08,.08,.12,10),e.mtx(n-r*.5,s+r*.85,l,0,0,Math.PI/2)),a.push({kind:"tank",at:[n,s+r+.06,l]})},radiator(e,n,s,l,i,o){const f=(s-n-.12)/3;for(let h=0;h<3;h++){const u=n+h*(f+.06);e.slab(t.radiator,u,l,o-.02,u+f,i,o+.02,{bevel:0})}for(const h of[l,i])e.slab(t.frame,n-.03,h-.03,o-.03,s+.03,h+.03,o+.03,{bevel:0});for(const h of[n,s])e.slab(t.frame,h-.03,l,o-.03,h+.03,i,o+.03,{bevel:0})},feed(e,n,s,l){const i=(m,r,f)=>new G(m,r,f).applyMatrix4(n).toArray(),o=i(0,l,0);for(let m=0;m<3;m++){const r=m*2.0944;e.pipe(t.strut,i(Math.cos(r)*s,s*s*.32,Math.sin(r)*s),o,.018,{seg:4})}e.add(t.feed,new ie(.05,.12,.26,10).applyMatrix4(new ve().makeRotationFromEuler(new ot().setFromRotationMatrix(n))),new ve().makeTranslation(o[0],o[1],o[2])),a.push({kind:"feed",at:i(0,l+.22,0)})}}}const Yt="drift.station/0",e0={wall:"thermal_paint",ceil:"anodized_panel",white:"thermal_paint:sun",wallDark:"anodized_panel",steelDark:"anodized_panel",steel:"anodized_panel:light",floor:"steel_tread",orange:"paint_worn_ochre",clothWarm:"mli_silver",cloth:"mli_silver",yellow:"paint_worn_ochre:yellow",red:"paint_worn_ochre:red",teal:"paint_worn_teal",rubber:"cable_braid",copper:"steel_bare:copper",bronze:"steel_bare:bronze",weld:"steel_bare:weld",pad:"rubber:pad",mliGold:"mli_gold",radiator:"radiator_panel"},t0=[{id:"outer_hatch",at:[0,1.1,6.85],r:.6},{id:"rail_w",at:[-2.3,1.06,7.4],r:.5},{id:"rail_e",at:[2.3,1.06,7.4],r:.5}],a0={key:"wall",width:1.2,sizes:[2.4,1.2],gap:.03,minW:.3,roofs:["airlock","corridor","hab","comm","mind","big","gallery"],under:.025,underKey:"steelDark"},o0={keys:{rail:"yellow",cable:"rubber",clamp:"steel",frame:"steelDark",lid:"wallDark",handle:"steel",body:"steelDark",wheel:"red"},cables:[{id:"hullE",from:[2.36,.97,7.4],to:[2.36,.97,22.9],r:.02,step:.5},{id:"hullW",from:[-2.36,.97,7.4],to:[-2.36,.97,22.9],r:.02,step:.5},{id:"evaE",from:[24.97,6.98,-31.2],to:[24.97,6.98,-16.8],r:.02,step:.5},{id:"evaS",from:[9.2,6.98,-31.37],to:[24.8,6.98,-31.37],r:.02,step:.5},{id:"hullEdrop",from:[2.36,.95,13],to:[2.36,.62,13],r:.016,step:.33}],handrails:[{id:"hatchA",at:[12.5,6,-28.75],ax:"x",len:.8},{id:"hatchB",at:[20.5,6,-28.75],ax:"x",len:.8},{id:"service",at:[10.7,6,-22.2],ax:"x",len:.8}],roofRails:{roofs:["airlock","corridor","hab","comm","gallery"],step:3,len:1,inset:.35},hatches:[{id:"corridorN",roof:"corridor",at:[1.3,0,-20]},{id:"corridorS",roof:"corridor",at:[1.3,0,-34]},{id:"hab",roof:"hab",at:[6,0,-11]},{id:"gallery",roof:"gallery",at:[32.4,0,-24]},{id:"airlock",roof:"airlock",at:[0,0,3.5]}],valves:[{id:"pipeA",at:[-1.2,3.75,-10]},{id:"pipeB",at:[-1.2,3.75,-30]},{id:"facade",at:[-1.4,3.1,7.02]}]},n0={cams:{deck:3,slope:3,rig:12,spot:12},views:[{id:"roof",x:0,y:7,z:-2,yaw:0,pitch:-.5,outside:!0,min:12},{id:"tanks",from:[14,3.9,-123.3],to:[5,1.9,-123.3],outside:!0,kind:"tank",min:3},{id:"dish",from:[16.8,8.3,-12.6],to:[14.8,6.3,-8.6],outside:!0,kind:"feed",min:1}]},r0={mli:"mliGold",strap:"steelDark",block:"steelDark",fin:"steel",tank:"white",tankAlt:"orange",band:"steelDark",pipe:"steel",radiator:"radiator",frame:"steelDark",strut:"steel",feed:"white"},B={schema:Yt,materials:e0,touch:t0,sheathing:a0,details:o0,gate:n0,units:r0};function l0({tier:t="desktop",base:a="",details:e=!0}={}){const{map:n,bad:s}=qe(F,B);if(s.length)throw new Error("станция: "+s.join("; "));const l=t==="desktop"?"desktop":"phone",i=Tt({tier:l,base:a,touch:(B.touch||[]).map(k=>[k.at[0],k.at[1],k.at[2],k.r])}),o=[...new Set(Object.values(n).map(k=>k.name))],m=i.levelMats(o);for(const k of Object.values(m)){const b=k.userData.mk;b&&b.uRoomMin&&(b.uRoomMin.value.set(-1e4,-1e4,-1e4),b.uRoomMax.value.set(1e4,1e4,1e4))}const r={};for(const[k,b]of Object.entries(Nt(F,B)))r[k]=[b[0],new Q(b[1]).getHex()];Object.assign(r,Se(r));for(const k of Object.keys(Se(r)))m[k]=m[r[k.slice(9)][0]];const f=class extends nt{constructor(k={}){super({...k,tints:r})}},h=B.units?Qt(B.units):null;function u(){if(!B.sheathing)return null;const k=new f,b=$t(k,B.sheathing,{tier:l}),d=[...B.details&&e?Zt(k,B.details,B.sheathing):[],...h&&e?h.anchors:[]],M=k.build(m,{shadows:!1});return M.userData.room="outside",M.name="hullSheets",{group:M,stat:b,details:d}}return{mk:i,mats:m,tints:r,Builder:f,dress:u,units:h,names:()=>o.slice(),ready:()=>i.ready(),tier:l}}export{B as STATION,l0 as makeHull};
