// Liste des outils de la toolbox — source unique, utilisée par toolbox.html et par le dock.
// Un objet par outil · img = capture 960×600 dans assets/previews/
// Les 4 premiers apparaissent dans le panneau « toolbox » du dock.
window.LBP_TOOLS = [
  { name: "Bavure v2 — encre, papier, halo", file: "tools/bavure2.html", img: "assets/previews/bavure2.webp", desc: "moteur réaliste : encre qui diffuse, halo, papier en relief" },
  { name: "Bavure — encre, diffusion, texture", file: "tools/bavure.html", img: "assets/previews/bavure.webp", desc: "ink bleed sur SVG/PNG, export PNG et SVG" },
  { name: "Atelier Raster — trames, pointillé, couches", file: "tools/raster.html", img: "assets/previews/raster.webp", desc: "stochastique, trame AM, dithering, pointillisme, séparation riso" },
  { name: "Outils GIF et Perspective", file: "tools/stickers.html", img: "assets/previews/stickers.webp", desc: "cf titre lol" },
  { name: "Motion Studio", file: "tools/motion-studio.html", img: "assets/previews/motion-studio.webp", desc: "" },
  { name: "Atelier typo", file: "tools/typo.html", img: "assets/previews/typo.webp", desc: "" },
  { name: "PNG/SVG vers STL — extruder une image en STL imprimable", file: "tools/relief1.html", img: "assets/previews/relief1.webp", desc: "3D en gros" },
  { name: "Embossage — matrices mâle / femelle depuis un SVG", file: "tools/embossage.html", img: "assets/previews/embossage.webp", desc: "avec tolérance" },
  { name: "TRAME — image → ASCII/PIXEL", file: "tools/pixascii.html", img: "assets/previews/pixascii.webp", desc: "" },
  { name: "Feuilleté — animation image par image", file: "tools/feuillete.html", img: "assets/previews/feuillete.webp", desc: "" },
  { name: "Perspective — outil de mockup", file: "tools/perspemock.html", img: "assets/previews/perspemock.webp", desc: "" },
  { name: "Découpe en bloc", file: "tools/padc.html", img: "assets/previews/padc.webp", desc: "" },
  { name: "Motion · animation de logos", file: "tools/motion-logo.html", img: "assets/previews/motion-logo.webp", desc: "" },
  { name: "Imposition — PDF en livret", file: "tools/imposition.html", img: "assets/previews/imposition.webp", desc: "livret, cahiers, zine" },
  { name: "Studio Rendu — rendu 3D réaliste", file: "tools/rendu.html", img: "", desc: "OBJ/STL, matériaux, path tracing, PNG sans fond" },
  { name: "Tirage — trames, couches, repérage", file: "tools/tirage.html", img: "assets/previews/tirage.webp", desc: "simulation riso, offset, sérigraphie ; décalage par couche, séparations" },
  { name: "Verre — réfraction, motif, lumière", file: "tools/verre.html", img: "assets/previews/verre.webp", desc: "verre cannelé, carreaux, martelé, motifs perso ; dispersion, dépoli, export PNG" },
  { name: "Points de croix — image en broderie", file: "tools/points-de-croix.html", img: "assets/previews/points-de-croix.webp", desc: "rendu brodé ou grille à broder, points perso SVG/PNG, retouche point par point, export PNG et SVG avec ou sans fond" },
  { name: "Bombe — spray, coulures, mur", file: "tools/bombe.html", img: "assets/previews/bombe.webp", desc: "peinture en bombe : palette réduite, nuage, postillons, coulures ; papier, béton, briques, carton, toile" },
  { name: "Cathodique — écran CRT", file: "tools/cathodique.html", img: "assets/previews/cathodique.webp", desc: "lignes de balayage, masque à points / grille / fentes, halo, courbure, aberration ; monochromes vert et ambre" },
  { name: "Taille-douce — gravure de billet", file: "tools/taille-douce.html", img: "assets/previews/taille-douce.webp", desc: "image regravée en lignes ondulées à épaisseur variable, hachures croisées, fond guilloché ; export PNG et SVG vectoriel" }
];
