import{o as Q,J as X,t as j,x as q,b as A,f as N,C as R,K as Y,O as E,V as T,T as Z,w as ee,X as ae}from"./index-CrTR7RqD.js";import"./operator-D6z51P0p.js";const te="drift.matlib/0",oe="Библиотека материалов станции (ТЗ 29.11, docs/MATKIT.md, docs/MATERIALS.md). В файле комнаты - только имя или псевдоним. Поменял здесь - поменялось во всех комнатах.",re={wall:"paint_worn_cream",wallDark:"paint_worn_cream:dark",ceil:"paint_worn_cream:ceil",orange:"paint_worn_ochre",yellow:"paint_worn_ochre:yellow",red:"paint_worn_ochre:red",teal:"paint_worn_teal",O2:"paint_worn_teal:o2",N2:"paint_worn_teal:n2",H2:"paint_worn_teal:h2",white:"paint_worn_cream:white",paper:"plastic_panel:paper",floor:"steel_tread",steel:"steel_bare",steelDark:"steel_bare:dark",weld:"steel_bare:weld",bronze:"steel_bare:bronze",copper:"steel_bare:copper",niche:"steel_bare:niche",nicheFrame:"steel_bare",pad:"rubber:pad",cloth:"fabric_upholstery",clothBlue:"fabric_upholstery:blue",clothWarm:"fabric_upholstery:warm",wood:"composite_layered",lamp:"emissive_strip",lampWarm:"emissive_strip:warm",glowWarm:"emissive_strip:hot",emerg:"emissive_strip:red"},ce={thermal_paint:{class:"paint",set:"paint",tint:!0,color:"#8a877f",contrast:.24,ao:.3,rough:[.55,.75],metal:0,normal:.3,wear:{edge:.35,corner:.3,touch:.4,under:"aluminium"},core:"steel",variants:{sun:{color:"#959185"},shade:{color:"#838580"}}},mli_gold:{class:"metal",set:"mli_gold",tint:!0,color:"#c9a25a",rough:[.18,.4],metal:1,normal:1.1,wear:{edge:.25},core:"wool"},mli_silver:{class:"metal",set:"mli_silver",tint:!0,color:"#c8ccd0",rough:[.15,.35],metal:1,normal:1.1,wear:{edge:.25},core:"wool"},anodized_panel:{class:"metal",set:"alu",tint:!0,color:"#3c434b",rough:[.35,.5],metal:.8,normal:.4,wear:{edge:.4,corner:.3},core:"steel",variants:{light:{color:"#a7aeb6"}}},radiator_panel:{class:"paint",set:"alu",tint:!0,color:"#e3e4e0",contrast:.06,ao:.1,rough:[.3,.45],metal:0,normal:.3,wear:{edge:.25,under:"aluminium"},core:"steel"},solar_cell:{class:"metal",set:"solar",color:"#2b3e66",rough:[.08,.2],metal:.6,normal:.5,core:"solid"},truss_tube:{class:"paint",set:"paint",tint:!0,color:"#c9cbc6",contrast:.1,ao:.2,rough:[.5,.65],metal:0,normal:.15,wear:{edge:.55,corner:.4,touch:.5,under:"steel_bare"},core:"steel"},cable_braid:{class:"plain",set:"fabric",tint:!0,color:"#3a3b3e",rough:[.7,.85],metal:0,normal:.8,wear:{floor:.2},core:"copper"},glass_port:{class:"glass",color:"#6f8aa0",rough:[.02,.06],metal:0,core:"solid"},paint_worn_cream:{class:"paint",set:"paint",tint:!0,color:"#c3c6bf",contrast:.12,ao:.2,rough:[.6,.66],metal:0,normal:.15,wear:{edge:.65,floor:.55,corner:.45,touch:.5,under:"primer"},core:"steel",variants:{dark:{color:"#5d646b"},ceil:{color:"#8e928d"},white:{color:"#d9d7cf"}}},paint_worn_teal:{class:"paint",set:"paint",tint:!0,color:"#579294",brand:"#84CBCD",contrast:.12,ao:.2,rough:[.55,.62],metal:0,normal:.15,wear:{edge:.7,floor:.5,corner:.4,touch:.6,under:"primer"},core:"steel",variants:{o2:{color:"#2f6fb8"},n2:{color:"#3c3f44"},h2:{color:"#b8342a"}}},paint_worn_ochre:{class:"paint",set:"paint",tint:!0,color:"#c8641e",contrast:.12,ao:.2,rough:[.55,.62],metal:0,normal:.15,wear:{edge:.7,floor:.5,corner:.4,touch:.6,under:"primer"},core:"steel",variants:{yellow:{color:"#c9a227"},red:{color:"#8e2a22"}}},steel_bare:{class:"metal",set:"steel",tint:!0,color:"#b5bcc2",rough:[.28,.5],metal:1,normal:1,wear:{corner:.5,touch:.6,edge:.25},core:"steel",variants:{dark:{color:"#55595e"},weld:{color:"#e6ecf2"},bronze:{color:"#b8854a"},copper:{color:"#d0794a",core:"copper"},niche:{color:"#8a9096"}}},primer:{class:"metal",set:"steel",tint:!0,color:"#8b9095",contrast:.3,rough:[.55,.7],metal:.25,normal:.4,wear:{corner:.4},core:"steel"},steel_tread:{class:"metal",set:"tread",tint:!0,color:"#6f747a",contrast:.45,rough:[.24,.66],metal:1,normal:1,wear:{floor:.7,corner:.55},core:"steel"},aluminium:{class:"metal",set:"alu",tint:!0,color:"#cdd2d7",rough:[.32,.45],metal:1,normal:.6,wear:{edge:.3,corner:.3},core:"steel"},plastic_panel:{class:"plain",set:"plastic",tint:!0,color:"#d9d7cf",rough:[.42,.6],metal:0,normal:.6,wear:{floor:.45,corner:.45,edge:.25,touch:.4},core:"solid",variants:{paper:{color:"#5d5b55"}}},rubber:{class:"plain",set:"rubber",tint:!0,color:"#1b1c1f",rough:[.82,.95],metal:0,normal:.7,wear:{floor:.3,touch:.3},core:"solid",variants:{pad:{color:"#9a8f6a"}}},fabric_upholstery:{class:"plain",set:"fabric",tint:!0,color:"#6f7a63",rough:[.86,.96],metal:0,normal:1,wear:{touch:.55,floor:.3},core:"foam",variants:{blue:{color:"#3c4f6b"},warm:{color:"#9a7a55"}}},glass:{class:"glass",color:"#9fc4d8",rough:[.03,.08],metal:0,core:"solid"},wood_board:{class:"plain",set:"wood",tint:!1,color:"#d8c2a2",rough:[.72,.86],metal:0,normal:1,wear:{edge:.6,touch:.45,floor:.3},core:"wood"},composite_layered:{class:"plain",set:"plastic",tint:!0,color:"#7d817c",contrast:.35,rough:[.78,.9],metal:0,normal:.5,wear:{edge:.4,touch:.35},core:"fibre"},insulation:{class:"plain",set:"fabric",tint:!0,color:"#d8c48a",rough:[.95,1],metal:0,normal:1.4,wear:{floor:.3},core:"wool"},cable:{class:"plain",set:"rubber",tint:!0,color:"#262729",rough:[.55,.7],metal:0,normal:.5,wear:{floor:.3},core:"copper"},emissive_strip:{class:"glow",color:"#cfe2ff",power:3.2,variants:{warm:{color:"#ffd2a0",power:3},hot:{color:"#ffb060",power:4},red:{color:"#ff2a1a",power:2.6}}},screen:{class:"glow",color:"#9fe0ff",power:1.5}},se={warm_living:{tint:[1.05,1,.93],env:.6,emerg:.12,note:"жилой отсек: тёплый, аварийные огни тлеют"},cold_service:{tint:[.95,1,1.06],env:.55,emerg:.12,note:"служебный: холодный"},emergency_red:{tint:[1.18,.82,.78],env:.55,emerg:1,note:"авария: красный свет в полную силу"}},ne={hab_v1:"warm_living",hold_v1:"cold_service",shaft_v1:"cold_service"},me={steel:{color:"#c4cbd1",rough:.3,metal:1,pattern:"scratch"},copper:{color:"#d07a4a",rough:.3,metal:1,pattern:"scratch"},wood:{color:"#b98d55",rough:.75,metal:0,pattern:"grain"},wool:{color:"#d9c27a",rough:1,metal:0,pattern:"fibre"},foam:{color:"#c9bf8e",rough:.95,metal:0,pattern:"pores"},fibre:{color:"#8e9187",rough:.9,metal:0,pattern:"grain"},solid:{color:"",rough:.6,metal:0,pattern:"none"}},b={schema:te,note:oe,aliases:re,materials:ce,moods:se,kitMood:ne,cores:me},ie=JSON.parse('{"paint":{"source":"https://ambientcg.com/view?id=Paint004","license":"CC0-1.0","credit":"ambientCG (Paint004), CC0","from":"Paint004 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":1,"mean":0.7216,"files":[{"path":"mat/paint_512_c.webp","size":512,"kind":"c","bytes":1954,"sha256":"cdad176c4e9217a53a3ff8c80ba5b6f7d847e3de70484d6ee80ee65f92dbd52e"},{"path":"mat/paint_512_n.webp","size":512,"kind":"n","bytes":51638,"sha256":"3a402c9f2fb599c874e8a620af035c07f99433a0bb303ba2af80ce279979b016"},{"path":"mat/paint_512_orm.webp","size":512,"kind":"orm","bytes":79328,"sha256":"f405680c8cd55ce515c1fc3f467fa459dc5bdf8b5b58ac47a0b63620adb5e290"},{"path":"mat/paint_1024_c.webp","size":1024,"kind":"c","bytes":6134,"sha256":"5ea301efea1b0efb7bd4f39944dc24d899ba080e3b2789a365a00d0e7b7b2857"},{"path":"mat/paint_1024_n.webp","size":1024,"kind":"n","bytes":244270,"sha256":"3512427a5448e49233865aa677acb80d341bb9b367e4dc879905fb220ad9e6fc"},{"path":"mat/paint_1024_orm.webp","size":1024,"kind":"orm","bytes":291056,"sha256":"c2036606e8eb80ac252718040b87a66db9149e541b5d28aa022ea133b2f8a297"}]},"steel":{"source":"https://ambientcg.com/view?id=Metal009","license":"CC0-1.0","credit":"ambientCG (Metal009), CC0","from":"Metal009 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":1,"mean":0.2976,"files":[{"path":"mat/steel_512_c.webp","size":512,"kind":"c","bytes":15272,"sha256":"ed72bf7a3d856469a313139e92e1d23408c1097c43cd8dd8b8deac2172225c17"},{"path":"mat/steel_512_n.webp","size":512,"kind":"n","bytes":3058,"sha256":"d01669b53ab076d17862f07eecd9da4f8604650f8a1600d208ddd8e1dee6ad89"},{"path":"mat/steel_512_orm.webp","size":512,"kind":"orm","bytes":32378,"sha256":"eb1a5621a2ae1afdc2d9c5127de94b0feef21df464e3591d020c136fb62e5125"},{"path":"mat/steel_1024_c.webp","size":1024,"kind":"c","bytes":54110,"sha256":"a78bf727efc4916fcd502e2e6a98e84b759c789ab3bbafda215c9a19f71c5de9"},{"path":"mat/steel_1024_n.webp","size":1024,"kind":"n","bytes":52266,"sha256":"43a60dd03847a39f7be0c0651de5d4cbaec5afec401f88bee5b1c8cc737c7b34"},{"path":"mat/steel_1024_orm.webp","size":1024,"kind":"orm","bytes":116954,"sha256":"9c60007503cbb1a69b5aebeadac37768177dae552c12f4da122862bf3327851a"}]},"tread":{"source":"https://ambientcg.com/view?id=DiamondPlate001","license":"CC0-1.0","credit":"ambientCG (DiamondPlate001), CC0","from":"DiamondPlate001 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":1,"mean":0.2064,"files":[{"path":"mat/tread_512_c.webp","size":512,"kind":"c","bytes":24566,"sha256":"7798a9c9c3f7e657c5f0c69ba86cf625b704c8c023691a426e956a0f61b7e6ca"},{"path":"mat/tread_512_n.webp","size":512,"kind":"n","bytes":60100,"sha256":"ff0f1ec8cebb74f4ac843fcd702b35a796c3b422308ac6ecbcd23bb2003071bc"},{"path":"mat/tread_512_orm.webp","size":512,"kind":"orm","bytes":104578,"sha256":"a2c6ae9dbdda329f47add601cafc6100d6e960a0e74506731f312a3c574ec0f1"},{"path":"mat/tread_1024_c.webp","size":1024,"kind":"c","bytes":72022,"sha256":"8a6f9da3dbaa5b5007e4dfb3c8d2ea13c2bd26de03dd8853bf47843db6b2233f"},{"path":"mat/tread_1024_n.webp","size":1024,"kind":"n","bytes":276818,"sha256":"62ed5230f3b9c5adea160cd22b336ff3d68903a736f34d39d023f5b1de33e2d3"},{"path":"mat/tread_1024_orm.webp","size":1024,"kind":"orm","bytes":316304,"sha256":"c8059918c8725736c19aaafd6b656d85226cd455bbeade0815afa5491518708e"}]},"alu":{"source":"https://ambientcg.com/view?id=Metal032","license":"CC0-1.0","credit":"ambientCG (Metal032), CC0","from":"Metal032 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":1,"mean":0.2424,"files":[{"path":"mat/alu_512_c.webp","size":512,"kind":"c","bytes":1754,"sha256":"0a2889539aafbbce94b9b9dd80ea008be63d9930e7ca6db4a207cf323622de70"},{"path":"mat/alu_512_n.webp","size":512,"kind":"n","bytes":548,"sha256":"9ec03e47e63acdb84856cf0b7d496d41b32a9854a421dd07271c73167f162d64"},{"path":"mat/alu_512_orm.webp","size":512,"kind":"orm","bytes":2542,"sha256":"2524f7c6cfbd30125f32ecf656928a3b079f1f94c1ff0619de6637abbe81c4f4"},{"path":"mat/alu_1024_c.webp","size":1024,"kind":"c","bytes":15470,"sha256":"b082a5ad93c9cacf9cbd449359ec6c29eec4e82b55f134e919987ffd5f2f5b8d"},{"path":"mat/alu_1024_n.webp","size":1024,"kind":"n","bytes":1948,"sha256":"ef1af1ca38990cdb87cf903847fe7056730f13f1f63d5d0e24d3961b93d4dfd5"},{"path":"mat/alu_1024_orm.webp","size":1024,"kind":"orm","bytes":11818,"sha256":"a95e756157714184113be50063f5b7266d14df75a6416ef75eb9af050f95833b"}]},"plastic":{"source":"https://ambientcg.com/view?id=Plastic010","license":"CC0-1.0","credit":"ambientCG (Plastic010), CC0","from":"Plastic010 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":1,"mean":0.3813,"files":[{"path":"mat/plastic_512_c.webp","size":512,"kind":"c","bytes":716,"sha256":"f723d3ebec4faeed238afd4a9f64f8703352d18334f2f77dfa58b014c7c4ca8d"},{"path":"mat/plastic_512_n.webp","size":512,"kind":"n","bytes":720,"sha256":"3873e72f4f614b9bc4be6722577ec982be84d19c42b76f0f355e2db342b4c699"},{"path":"mat/plastic_512_orm.webp","size":512,"kind":"orm","bytes":20420,"sha256":"8c80ee76f9230e2bc633e9df4faee97bace43b0908c2f1ea3968c9226c688268"},{"path":"mat/plastic_1024_c.webp","size":1024,"kind":"c","bytes":2572,"sha256":"7ecb814a9bebfef36e3f4f1f92298b350dd306a45b40b9cfda9e86d15643641e"},{"path":"mat/plastic_1024_n.webp","size":1024,"kind":"n","bytes":4656,"sha256":"1cb245f47001fb32e52d050364616094249ef70fee10ee2f7793ac2064b5e5a9"},{"path":"mat/plastic_1024_orm.webp","size":1024,"kind":"orm","bytes":88034,"sha256":"45a5fca248f9d4eed8c810ea01e552f48e3806d573b4c6f45d97bec6d2890ea0"}]},"fabric":{"source":"https://ambientcg.com/view?id=Fabric045","license":"CC0-1.0","credit":"ambientCG (Fabric045), CC0","from":"Fabric045 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":0.6,"mean":0.5477,"files":[{"path":"mat/fabric_512_c.webp","size":512,"kind":"c","bytes":77034,"sha256":"00afa8f6578e2d18891bd3b8a6937fbb8a004c2a6cec8aa5d78092b8a0f85c8e"},{"path":"mat/fabric_512_n.webp","size":512,"kind":"n","bytes":156840,"sha256":"a5cba522abdd0753dc626cb5288c6042083cb0be61e2a49e4fcb6c2f8a391e52"},{"path":"mat/fabric_512_orm.webp","size":512,"kind":"orm","bytes":51314,"sha256":"4c3a4e3b298de6b76b31561b2669084b0de3b3694b82d52eb33ac6aaee8f4286"},{"path":"mat/fabric_1024_c.webp","size":1024,"kind":"c","bytes":305958,"sha256":"4e7bed3d58ddeb7f2dac02f26cd30e2d6ab01f1573dc2f3ff0f0583518ba5dbf"},{"path":"mat/fabric_1024_n.webp","size":1024,"kind":"n","bytes":648394,"sha256":"f4a177ac043cf1a8ac03e2385b5669852654aa887a4cd8196b1a5f0539807b86"},{"path":"mat/fabric_1024_orm.webp","size":1024,"kind":"orm","bytes":186704,"sha256":"54345165a1414a751b83b40c13ed3faf205931b78b86434ca6d7e5f39a5b92ae"}]},"wood":{"source":"https://ambientcg.com/view?id=Wood049","license":"CC0-1.0","credit":"ambientCG (Wood049), CC0","from":"Wood049 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":1.2,"mean":0.1375,"files":[{"path":"mat/wood_512_c.webp","size":512,"kind":"c","bytes":37248,"sha256":"3460638a1e10610ab823c289181305f20018b3372b3375c0c6a1fa3c4b2a3cba"},{"path":"mat/wood_512_n.webp","size":512,"kind":"n","bytes":52082,"sha256":"8c8ae90d3169dd9a98d3220c4a884e79e21f1d8678a37151d656d6171afa9be3"},{"path":"mat/wood_512_orm.webp","size":512,"kind":"orm","bytes":58066,"sha256":"17994991500f9ba23c3cbbd028916f6181264f38c8a0c4bb8f0c04e6e52901f5"},{"path":"mat/wood_1024_c.webp","size":1024,"kind":"c","bytes":128480,"sha256":"46ec69dc8118a6739fc9948abf91901e4099729faa05e621662a97d966d17bdb"},{"path":"mat/wood_1024_n.webp","size":1024,"kind":"n","bytes":245894,"sha256":"5ff4997aca0530e16f1d617b21f9b03bb5dfdeca25ab28e7a8275aab24ef2dab"},{"path":"mat/wood_1024_orm.webp","size":1024,"kind":"orm","bytes":315146,"sha256":"ddd6c9e508326bbe9e89cc533c33f783d8ebdf7974ab1922231ef78a02477802"}]},"rubber":{"source":"https://ambientcg.com/view?id=Rubber004","license":"CC0-1.0","credit":"ambientCG (Rubber004), CC0","from":"Rubber004 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":0.8,"mean":0.0248,"files":[{"path":"mat/rubber_512_c.webp","size":512,"kind":"c","bytes":51756,"sha256":"2daac0809c0d3580432fa93fde083f9dde083b736ae6188b5e5dd6d3df5886cb"},{"path":"mat/rubber_512_n.webp","size":512,"kind":"n","bytes":106114,"sha256":"7cafb7bd5f4b09e58d3cf9888da82fc508befc3e0d8064ea7992f66ba948b19b"},{"path":"mat/rubber_512_orm.webp","size":512,"kind":"orm","bytes":54540,"sha256":"ce59a78d15021ad18a0e1a69ff94a4fe81d073cf3f2ce728feb4d220ed3c7983"},{"path":"mat/rubber_1024_c.webp","size":1024,"kind":"c","bytes":217106,"sha256":"f26783eb7c9cbd3ce955af547bad07fec31b1a7f24376669e527a40ec438c2ad"},{"path":"mat/rubber_1024_n.webp","size":1024,"kind":"n","bytes":565042,"sha256":"43065ea3af520e756c24cb96c656b181c5128bfd371b10be498fab82f8005907"},{"path":"mat/rubber_1024_orm.webp","size":1024,"kind":"orm","bytes":366618,"sha256":"8b2c7257df5da49284d26ebe4bb79146e21bad8696f2dba44411fc3a3162255d"}]},"mli_gold":{"source":"https://ambientcg.com/view?id=Foil002","license":"CC0-1.0","credit":"ambientCG (Foil002), CC0","from":"Foil002 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":0.8,"mean":0.6955,"files":[{"path":"mat/mli_gold_512_c.webp","size":512,"kind":"c","bytes":718,"sha256":"9b87acb6a3d27693e69eb9b78fbfcc63beb2d94035f14b38abd4530d97cfc0a9"},{"path":"mat/mli_gold_512_n.webp","size":512,"kind":"n","bytes":126508,"sha256":"71c630e41c6881bf6591cb4e636f2c0a574e8ed71a58d4e701dbbb92db80201c"},{"path":"mat/mli_gold_512_orm.webp","size":512,"kind":"orm","bytes":13196,"sha256":"42a30d506a6f8886c1a44b479a0a45921971a686057b339db055346d72748dde"},{"path":"mat/mli_gold_1024_c.webp","size":1024,"kind":"c","bytes":3778,"sha256":"b750b8005934b65a4476cea8c1cd5bae54dcbb0bb38eef901bda9bae427ac11b"},{"path":"mat/mli_gold_1024_n.webp","size":1024,"kind":"n","bytes":442852,"sha256":"2f7aab47dbdde2f933bb8f7f215fe6285677dbfb5377376be38a9e615bacbdd6"},{"path":"mat/mli_gold_1024_orm.webp","size":1024,"kind":"orm","bytes":52352,"sha256":"6b4a54b89f15bdc2b2f116e3b59c6284c420aa3076ad99df58a20931ab5b05aa"}]},"mli_silver":{"source":"https://ambientcg.com/view?id=Foil003","license":"CC0-1.0","credit":"ambientCG (Foil003), CC0","from":"Foil003 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":0.8,"mean":0.2141,"files":[{"path":"mat/mli_silver_512_c.webp","size":512,"kind":"c","bytes":1682,"sha256":"a5ce04515eb5dcc822f97ed4498c3f4653b4187415266f25b6f0c56e5f479cf6"},{"path":"mat/mli_silver_512_n.webp","size":512,"kind":"n","bytes":73934,"sha256":"0500578168f69e562cf769eb187267defdf2f6408e5c7a0456c3c617a5e29f14"},{"path":"mat/mli_silver_512_orm.webp","size":512,"kind":"orm","bytes":4550,"sha256":"7479769b782f269e4e1b77d64697d9a7a272631b9b18b4adf196d6ac4c82b22a"},{"path":"mat/mli_silver_1024_c.webp","size":1024,"kind":"c","bytes":12828,"sha256":"d341ee0ddd022a871845638b1316d149c1363a0c2709746252467407b7c7aeb6"},{"path":"mat/mli_silver_1024_n.webp","size":1024,"kind":"n","bytes":260462,"sha256":"021c4f389644a1b55d704016ffb4f2148608d11da2ab5e0cbd2cfd342e1f55cc"},{"path":"mat/mli_silver_1024_orm.webp","size":1024,"kind":"orm","bytes":23644,"sha256":"0334810717f52d823370067ff5e4d5c2f2799173117f0a10f886a847c951c8ca"}]},"solar":{"source":"https://ambientcg.com/view?id=SolarPanel003","license":"CC0-1.0","credit":"ambientCG (SolarPanel003), CC0","from":"SolarPanel003 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":1,"mean":0.0544,"files":[{"path":"mat/solar_512_c.webp","size":512,"kind":"c","bytes":56536,"sha256":"29f4685afb087cbf000ff7c8e43b5d2fca7539ab33ca2eb92963f3a891300394"},{"path":"mat/solar_512_n.webp","size":512,"kind":"n","bytes":5368,"sha256":"84dcf2ffa7e0f15ed0dae7d49686518c7078c28e77ac6c9ffbe8cdcf244aad88"},{"path":"mat/solar_512_orm.webp","size":512,"kind":"orm","bytes":32668,"sha256":"35f28b66901718fc0c44b0d23a4f7a331ee6ec3a3aa805c8c41906107d3febc2"},{"path":"mat/solar_1024_c.webp","size":1024,"kind":"c","bytes":170740,"sha256":"e7679c651ec8e4db48c091f50421f61da123cd766d2e530e95087019267b1de0"},{"path":"mat/solar_1024_n.webp","size":1024,"kind":"n","bytes":22136,"sha256":"f4a8147add53a04a886f7bee812acb1dc3766d50a09c26bd3d02b7a9c8119417"},{"path":"mat/solar_1024_orm.webp","size":1024,"kind":"orm","bytes":92570,"sha256":"325fedc06a6f42eca5506fa091ff8c0ebebf4652eca47ccef461461d52d4053c"}]}}'),B={sets:ie},O=(e,o)=>!!e&&Object.prototype.hasOwnProperty.call(e,o);function y(e,o){if(!o||typeof o!="string")return null;let r=o,c=0;for(;O(e.aliases,r)&&c++<4;)r=e.aliases[r];const[m,a="",d]=r.split(":");if(d!==void 0||!O(e.materials,m))return null;const k=e.materials[m];if(a&&!O(k.variants,a))return null;const f=a?{...k,...k.variants[a]}:{...k};return delete f.variants,{key:o,name:m,variant:a,def:f}}const D=8,le={none:0,scratch:1,grain:2,fibre:3,pores:4},de=`
attribute vec3 aMkHalf; attribute vec3 aMkMid;
#ifdef MK_FLAT
attribute vec3 aFlat; attribute vec3 aFlatN;
#endif
#ifdef MK_CUT
attribute float aCut;
#endif
varying vec3 vMkP; varying vec3 vMkN; varying vec3 vMkR; varying vec3 vMkH; varying vec3 vMkM; varying vec3 vMkO; varying float vMkCut;
`,fe=`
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
`,be=`
uniform sampler2D uMkC; uniform sampler2D uMkN; uniform sampler2D uMkORM;
uniform float uMkTile; uniform vec3 uMkColor; uniform vec2 uMkRough; uniform float uMkMetal; uniform float uMkNormal;
uniform float uMkTint; uniform float uMkMean; uniform float uMkContrast; uniform float uMkAOk; uniform vec4 uMkWear;
uniform vec3 uMkUnder; uniform vec2 uMkUnderRM;
uniform vec3 uMkCore; uniform vec2 uMkCoreRM; uniform float uMkCorePat;
uniform vec3 uRoomMin; uniform vec3 uRoomMax;
uniform vec4 uMkTouch[${D}];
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
`,ke=`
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
  for (int i = 0; i < ${D}; i++) { vec4 t = uMkTouch[i]; if (t.w > 0.0) mkTouch = max(mkTouch, 1.0 - smoothstep(t.w * 0.3, t.w, distance(vMkR, t.xyz))); }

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
`;function ue(e,o){Object.assign(e.uniforms,o.userData.mk),e.vertexShader=de+e.vertexShader.replace("#include <worldpos_vertex>",fe),e.fragmentShader=be+e.fragmentShader.replace("#include <map_fragment>",ke).replace("#include <color_fragment>","").replace("#include <roughnessmap_fragment>","float roughnessFactor = mkRough;").replace("#include <metalnessmap_fragment>","float metalnessFactor = mkMetal;").replace("#include <normal_fragment_maps>","normal = mkPerturb(normal, mkQ0, mkQ1, mkS0, mkS1, normalize(mkTN));").replace("#include <aomap_fragment>",`#include <aomap_fragment>
  reflectedLight.indirectDiffuse *= mkAO; reflectedLight.indirectSpecular *= mkAO;`)}function pe(e){return"mk1:"+Object.keys(e).sort().join(",")}const he={c:()=>H([204,204,204,255],!0),n:()=>H([128,128,255,255],!1),orm:()=>H([255,140,0,255],!1)};function H(e,o){const r=new Q(new Uint8Array(e),1,1,X);return r.colorSpace=o?j:q,r.needsUpdate=!0,r}function _e(e,o){const r=e&&e.moods||{},c=e&&e.kitMood&&e.kitMood[o]||"warm_living";return{name:c,...r[c]||{tint:[1.05,1,.93],env:1,emerg:.12}}}const K={phone:{size:512,tri:!1,aniso:2},desktop:{size:1024,tri:!0,aniso:8},high:{size:1024,tri:!0,aniso:16},cine:{size:1024,tri:!0,aniso:16}},G=e=>new R(e),S=new Map,U=new Set;function W(e,o,r,c,m){const a=`${o}:${r}:${c}`;if(S.has(a))return S.get(a);const d=B.sets[o],k=d&&d.files.find(u=>u.size===r&&u.kind===c),f={value:he[c]()};if(k&&typeof Image<"u"){const u=new Promise(i=>{const l=new Image;l.decoding="async",l.onload=()=>{const M=new Z(l);M.colorSpace=c==="c"?j:q,M.wrapS=M.wrapT=ee,M.anisotropy=m,M.needsUpdate=!0;const x=f.value;f.value=M,x.dispose(),i(!0)},l.onerror=()=>i(!1),l.src=e+k.path});U.add(u),u.then(()=>U.delete(u))}return S.set(a,f),f}function Me({tier:e="desktop",size:o=null,touch:r=[],base:c="",kit:m=""}={}){const a=K[e]||K.desktop,d={uRoomMin:{value:new A(0,0,0)},uRoomMax:{value:o?new A(...o):new A(1e3,1e3,1e3)}},k={value:Array.from({length:D},(s,n)=>r[n]?new N(r[n][0],r[n][1],r[n][2],r[n][3]||.35):new N(0,-100,0,0))},f={value:0},u=new Map,i=[];function l(s,{flat:n=!1,cut:h=!1,vertex:p=!1}={}){const t=s.def;if(t.class==="glow"){const v=Y(t.color,t.power);return v.userData.mkName=s.name,v}if(t.class==="glass"){const v=new E({color:t.color,roughness:t.rough[0],metalness:0,transparent:!0,opacity:.35,depthWrite:!1});return v.userData.mkName=s.name,v}const C=B.sets[t.set],z=b.cores[t.core],w=t.wear&&t.wear.under?y(b,t.wear.under).def:null,g={};t.class==="paint"&&(g.MK_PAINT=""),n&&(g.MK_FLAT=""),h&&(g.MK_CUT=""),a.tri&&(g.MK_TRI="");const P=t.wear||{},J={uMkC:W(c,t.set,a.size,"c",a.aniso),uMkN:W(c,t.set,a.size,"n",a.aniso),uMkORM:W(c,t.set,a.size,"orm",a.aniso),uMkTile:{value:C.tile},uMkColor:{value:G(t.color)},uMkRough:{value:new T(t.rough[0],t.rough[1])},uMkMetal:{value:t.metal},uMkNormal:{value:t.normal??1},uMkTint:{value:t.tint?1:0},uMkMean:{value:C.mean||.6},uMkContrast:{value:t.contrast??.6},uMkAOk:{value:t.ao??1},uMkWear:{value:new N(P.edge||0,P.floor||0,P.corner||0,P.touch||0)},uMkUnder:{value:G(w?w.color:"#000000")},uMkUnderRM:{value:new T(w?w.rough[0]:.5,w?w.metal:0)},uMkCore:{value:z.color?G(z.color):new R(0,0,0)},uMkCoreRM:{value:new T(z.rough,z.metal)},uMkCorePat:{value:le[z.pattern]||0},uRoomMin:d.uRoomMin,uRoomMax:d.uRoomMax,uMkTouch:k,uMkOff:f},_=new E({color:16777215,roughness:1,metalness:1,vertexColors:p});_.defines=g,_.userData.mk=J,_.userData.mkName=s.name,_.userData.mkKey=s.key,_.onBeforeCompile=v=>ue(v,_);const V=pe(g);return _.customProgramCacheKey=()=>V,i.push(_),_}function M(s,{cut:n=!1,vertex:h=!1}={}){const p=(n?"cut|":"body|")+(h?"v|":"")+s;if(u.has(p))return u.get(p);const t=y(b,s);if(!t)throw new Error("matkit: нет материала "+s);const C=l(t,{cut:n&&t.def.class!=="glow"&&t.def.class!=="glass",vertex:h&&t.def.class!=="glow"&&t.def.class!=="glass"});return u.set(p,C),C}const x={};for(const s of[...Object.keys(b.aliases),...Object.keys(b.materials)]){const n=y(b,s);n&&n.def.class!=="glow"&&(x[s]=["mk_"+n.name,new R(n.def.color).getHex()])}for(const[s,n]of Object.entries(b.materials))for(const h of Object.keys(n.variants||{})){const p=y(b,s+":"+h);p.def.class!=="glow"&&(x[s+":"+h]=["mk_"+s,new R(p.def.color).getHex()])}function $(s=null){const n={};for(const h of s||Object.keys(b.materials)){const p=y(b,h);p.def.class!=="glow"&&(n["mk_"+h]=l(p,{flat:!0,vertex:p.def.class!=="glass"}))}return n}return{tier:e,material:M,tints:x,levelMats:$,mood:_e(b,m),ready:()=>Promise.all([...U]),setOff(s){f.value=s?1:0},names:()=>[...u.keys()],dispose(){for(const s of i)s.dispose()}}}const L="drift.station/0";function I(e,o){const r={},c=[];(!o||o.schema!==L)&&c.push(`схема: ждём ${L}`);for(const[m,a]of Object.entries(o&&o.materials||{})){const d=y(e,a);d?d.def.class==="glow"?c.push(`${m}: ${a} светится - огни корпуса не здесь (этап 3)`):r[m]=d:c.push(`${m}: нет в библиотеке ${a}`)}for(const[m,a]of(o&&o.touch||[]).entries())(!Array.isArray(a.at)||a.at.length!==3||!a.at.every(Number.isFinite))&&c.push(`touch[${m}].at: [x, y, z]`),a.r>0&&a.r<=2||c.push(`touch[${m}].r: 0..2 м`);return{map:r,bad:c}}function ve(e,o){const{map:r}=I(e,o),c={};for(const[m,a]of Object.entries(r))c[m]=["mk_"+a.name,a.def.color];return c}const we="drift.station/0",ge="Корпус станции снаружи (ТЗ корпуса 29.11, docs/HULL.md). Этап 1: какой материал библиотеки (materials/library.json) берёт каждый ключ сборщика снаружи. Ключ - имя оттенка в exterior.js / ship.js / havoc.js, значение - имя материала библиотеки или «имя:вариант». Внутри станции эти же ключи берут свои материалы (aliases библиотеки), снаружи - эти. Цвета предметов, названные в docs/ATMOSPHERE.md фактом сцены (оранжевый кожух привода, бирюзовый балок вышки), ключ сохраняет: orange и teal - краска библиотеки того же цвета.",ye={wall:"thermal_paint",ceil:"thermal_paint:shade",white:"thermal_paint:sun",wallDark:"anodized_panel",steelDark:"anodized_panel",steel:"anodized_panel:light",floor:"steel_tread",orange:"paint_worn_ochre",clothWarm:"mli_silver",cloth:"mli_silver",yellow:"paint_worn_ochre:yellow",red:"paint_worn_ochre:red",teal:"paint_worn_teal",rubber:"cable_braid",copper:"steel_bare:copper",bronze:"steel_bare:bronze",weld:"steel_bare:weld",pad:"rubber:pad"},xe=[{id:"outer_hatch",note:"внешний люк шлюза: колесо и рукоять (OUTER_HATCH ext_data.js)",at:[0,1.1,6.85],r:.6},{id:"rail_w",note:"начало левого поручня у фасада: за него берутся, выходя из шлюза",at:[-2.3,1.06,7.4],r:.5},{id:"rail_e",note:"начало правого поручня у фасада",at:[2.3,1.06,7.4],r:.5}],F={schema:we,note:ge,materials:ye,touch:xe};function Re({tier:e="desktop",base:o=""}={}){const{map:r,bad:c}=I(b,F);if(c.length)throw new Error("станция: "+c.join("; "));const m=e==="desktop"?"desktop":"phone",a=Me({tier:m,base:o,touch:(F.touch||[]).map(i=>[i.at[0],i.at[1],i.at[2],i.r])}),d=[...new Set(Object.values(r).map(i=>i.name))],k=a.levelMats(d);for(const i of Object.values(k)){const l=i.userData.mk;l&&l.uRoomMin&&(l.uRoomMin.value.set(-1e4,-1e4,-1e4),l.uRoomMax.value.set(1e4,1e4,1e4))}const f={};for(const[i,l]of Object.entries(ve(b,F)))f[i]=[l[0],new R(l[1]).getHex()];return{mk:a,mats:k,tints:f,Builder:class extends ae{constructor(i={}){super({...i,tints:f})}},names:()=>d.slice(),ready:()=>a.ready(),tier:m}}export{F as STATION,Re as makeHull};
