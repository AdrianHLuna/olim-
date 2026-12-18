# Manual de Prompts de Imágenes e Ilustraciones (AISO v3)
## Olimé Advanced Beauty Lab — Medicina Estética y Antienvejecimiento
**Ciudad:** Ciudad de México
**Especialidad:** Máster en Medicina Estética, Nutrición y Antienvejecimiento · Oftalmología

**Nota de discreción:** este catálogo cubre medicina estética facial y corporal (rostro, ojeras, piel, contorno corporal). Nunca contenido clínico-gráfico ni gore: se usan renders 3D anatómicos esquemáticos y limpios para temas de piel/pigmentación, fotografía editorial de spa/laboratorio de belleza (sin pacientes expuestos ni procedimientos invasivos en primer plano) para tratamientos, y fotografía de estilo de vida discreta para síntomas — una mano sobre la mejilla, una mirada al espejo, nunca un antes/después real ni afirmaciones de resultado garantizado. Cero desnudez, cero agujas en primer plano, cero sangre.

Cada prompt indica entre paréntesis la ruta de archivo exacta (`public/images/...jpeg`), tomada directamente de los IDs de `src/data`.

---

## 🤖 PROMPT INICIAL DE CONTEXTO MASTER PARA GEMINI / CHATGPT / MIDJOURNEY

```text
Rol: Experto en fotografía editorial de belleza y renders médico-estéticos de nivel premium para un laboratorio de medicina estética boutique de alta gama.
Tono: Sofisticado, cálido y preciso — editorial de revista de belleza, nunca clínico-frío ni genérico de spa de bajo costo.
Estilo: Renders 3D anatómicos limpios de corte/sección de piel (para condiciones de pigmentación/textura); fotografía editorial de laboratorio de belleza boutique (salas, texturas, productos, luz cálida) para tratamientos; fotografía de estilo de vida discreta (gestos, miradas, texturas de piel) para síntomas — nunca agujas, instrumentos invasivos o procedimientos en primer plano.
Identidad visual OBLIGATORIA (paleta real de marca — usar SOLO estos tonos): verde botella profundo (#1F3B32) como acento estructural, oro mate (#A8823D) como acento cálido/premium, porcelana cálida (#FAF4F0) como fondo dominante, gris cálido (#7A6F68) para detalle secundario. Nunca el rojo-arcilla (#C06B52), reservado exclusivamente a la interfaz de aviso del sitio.
Restricciones: Cero desnudez, cero agujas o instrumentos invasivos en primer plano, cero sangre, cero antes/después de pacientes reales. Prohibidos hologramas, neones, HUDs futuristas. Cero palabras, texto, marcas de agua, firmas o números.
Formato: JPEG horizontal de aspecto 16:9 (--ar 16:9 --v 6.0).

Instrucciones generales de color y estilo:
- Lighting: Warm, soft editorial studio lighting — golden-hour warmth, never cold-clinical or harsh.
- Color Palette: Deep Bottle Green (#1F3B32), Matte Gold (#A8823D), Warm Porcelain (#FAF4F0), Warm Grey (#7A6F68), natural skin tones.
- Composition: Centered or asymmetric editorial framing, generous negative space, calm and premium — never cluttered.
- Suffixes: realistic medical CGI or high-fidelity editorial beauty photography, 8k, photorealistic textures, soft editorial grade --ar 16:9 --v 6.0
- Negative Prompt: hologram, sci-fi, futuristic, neon, glowing digital UI, hud, text, words, letters, watermark, signature, nudity, needles, invasive instruments in close-up, excessive blood, gore, before-and-after patient photos, dark/cold background.

Estas son instrucciones, no hagas imágenes todavía.
```

---

## 🌿 SECCIÓN 1: PROMPTS PARA CONDICIONES (30)

### 1. Envejecimiento Cutáneo Intrínseco (`public/images/diseases/cronoenvejecimiento-cutaneo.jpeg`)
```text
3D anatomical cross-section illustration of skin layers showing a thinning dermis with reduced collagen fiber density, clean educational style, non-graphic.
Lighting: Soft warm studio lighting. Color Palette: Matte Gold (#A8823D) collagen fibers, Deep Bottle Green (#1F3B32) outline, Warm Porcelain (#FAF4F0) background. Composition: Centered macro cross-section. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: gore, text, watermark.
```

### 2. Fotoenvejecimiento Cutáneo (`public/images/diseases/fotoenvejecimiento-cutaneo.jpeg`)
```text
Warm editorial photo of a woman's hand holding a sun hat beside a window with soft golden light, symbolizing sun-related skin aging awareness, discreet and elegant, no skin close-up.
Lighting: Warm golden-hour light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered, calm lifestyle framing. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### 3. Arrugas Dinámicas y Estáticas (`public/images/diseases/arrugas-dinamicas-estaticas.jpeg`)
```text
3D anatomical schematic illustration of facial muscle fibers beneath a skin layer, showing subtle contraction lines near the eye area, clean educational diagram style, non-graphic.
Lighting: Soft studio lighting. Color Palette: Deep Bottle Green (#1F3B32) muscle outline, Matte Gold (#A8823D) accent, Warm Porcelain (#FAF4F0). Composition: Centered macro diagram. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: gore, text.
```

### 4. Laxitud Cutánea Facial (`public/images/diseases/laxitud-cutanea-facial.jpeg`)
```text
Warm editorial photo of a woman gently touching her jawline while looking in a soft-focus mirror, calm and dignified expression, discreet framing, no explicit skin close-up.
Lighting: Soft warm light. Color Palette: Deep Bottle Green (#1F3B32) clothing accent, Warm Porcelain (#FAF4F0). Composition: Centered, discreet portrait. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### 5. Pérdida de Volumen Facial (`public/images/diseases/perdida-volumen-facial.jpeg`)
```text
3D anatomical schematic illustration of facial fat compartments (cheek, temple) shown as soft translucent volumes over a skull outline, clean educational diagram style.
Lighting: Soft studio lighting. Color Palette: Matte Gold (#A8823D) fat compartments, Deep Bottle Green (#1F3B32) outline, Warm Porcelain (#FAF4F0). Composition: Centered anatomical diagram. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: gore, text.
```

### 6. Alteraciones del Contorno y Óvalo Facial (`public/images/diseases/alteraciones-contorno-ovalo-facial.jpeg`)
```text
Warm editorial photo of a woman's profile silhouette against soft golden light, emphasizing the jawline contour, elegant and discreet, no explicit detail.
Lighting: Warm rim light. Color Palette: Deep Bottle Green (#1F3B32), Matte Gold (#A8823D) rim highlight. Composition: Centered profile silhouette. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### 7. Ojeras de Componente Vascular (`public/images/diseases/ojeras-componente-vascular.jpeg`)
```text
3D anatomical cross-section illustration of thin under-eye skin showing superficial blood vessels, clean educational style, subtle bluish tone, non-graphic.
Lighting: Soft studio lighting. Color Palette: Deep Bottle Green (#1F3B32) vessel outline, Warm Porcelain (#FAF4F0) background. Composition: Centered macro cross-section. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: gore, text.
```

### 8. Ojeras de Componente Estructural (`public/images/diseases/ojeras-componente-estructural.jpeg`)
```text
3D anatomical schematic illustration of the orbital bone rim and a shallow tear-trough groove beneath the eye, clean educational diagram style, non-graphic.
Lighting: Soft studio lighting. Color Palette: Matte Gold (#A8823D) bone highlight, Deep Bottle Green (#1F3B32) outline, Warm Porcelain (#FAF4F0). Composition: Centered macro diagram. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: gore, text.
```

### 9. Envejecimiento Cutáneo Periocular (`public/images/diseases/envejecimiento-cutaneo-periocular.jpeg`)
```text
Warm editorial close-up photo of a woman's eye area with a soft, calm expression and gentle natural light, emphasizing elegance rather than imperfection, discreet framing.
Lighting: Soft natural light. Color Palette: Deep Bottle Green (#1F3B32), Warm Porcelain (#FAF4F0). Composition: Centered eye-area portrait. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### 10. Melasma (`public/images/diseases/melasma.jpeg`)
```text
3D schematic illustration of facial skin tone map showing soft symmetrical darker patches on cheeks and forehead, flat clean educational infographic style, non-graphic.
Lighting: Soft studio light. Color Palette: Matte Gold (#A8823D) patch tone, Warm Porcelain (#FAF4F0) base. Composition: Centered face-tone diagram. Suffixes: clean flat illustration, realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### 11. Léntigos Solares (`public/images/diseases/lentigos-solares.jpeg`)
```text
Warm editorial photo of sunlight filtering through a window onto a plain porcelain surface, symbolizing cumulative sun exposure, abstract and discreet, no skin shown.
Lighting: Warm dappled sunlight. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered abstract light study. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### 12. Acné Inflamatorio Leve a Moderado (`public/images/diseases/acne-inflamatorio-leve-moderado.jpeg`)
```text
3D schematic illustration of a skin follicle cross-section with mild inflammation highlighted, clean educational textbook style, non-graphic, no visible pus or lesions.
Lighting: Soft studio lighting. Color Palette: Deep Bottle Green (#1F3B32) outline, soft warm highlight for inflammation, Warm Porcelain (#FAF4F0). Composition: Centered macro cross-section. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: gore, text.
```

### 13. Cicatrices Atróficas Secundarias al Acné (`public/images/diseases/cicatrices-atroficas-acne.jpeg`)
```text
3D schematic illustration of a skin surface with subtle irregular texture (soft depressions), clean educational diagram style, non-graphic.
Lighting: Soft studio lighting. Color Palette: Matte Gold (#A8823D), Deep Bottle Green (#1F3B32) outline, Warm Porcelain (#FAF4F0). Composition: Centered macro texture diagram. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: gore, text.
```

### 14. Adiposidad Localizada Submentoniana (`public/images/diseases/adiposidad-submentoniana.jpeg`)
```text
Warm editorial photo of a woman's jawline and neck in soft profile light, calm and elegant, no explicit close-up of the chin area.
Lighting: Warm soft light. Color Palette: Deep Bottle Green (#1F3B32), Warm Porcelain (#FAF4F0). Composition: Centered profile. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### 15. Lipodistrofia Ginoide (Celulitis) (`public/images/diseases/lipodistrofia-ginoide-celulitis.jpeg`)
```text
Warm editorial photo of soft draped fabric textures in warm porcelain and gold tones, symbolizing body skin texture and care, fully abstract and discreet, no body shown.
Lighting: Soft diffused light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered abstract fabric texture. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, text, watermark.
```

---

### 16. Elastosis Solar (`public/images/diseases/elastosis-solar.jpeg`)
```text
3D anatomical cross-section illustration of degenerated elastic fibers in the dermis, thickened and yellowish, clean educational diagram style, non-graphic.
Lighting: Soft studio lighting. Color Palette: Matte Gold (#A8823D) fiber tone, Deep Bottle Green (#1F3B32) outline, Warm Porcelain (#FAF4F0). Composition: Centered macro cross-section. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: gore, text, watermark.
```

### 17. Hiperpigmentación Periorbitaria (`public/images/diseases/hiperpigmentacion-periorbitaria.jpeg`)
```text
Warm editorial close-up photo of a woman's eye area with warm brown undertone lighting, calm and composed expression, discreet framing, no explicit close-up.
Lighting: Soft warm light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered eye-area portrait. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### 18. Hiperpigmentación Postinflamatoria (`public/images/diseases/hiperpigmentacion-postinflamatoria.jpeg`)
```text
3D schematic illustration of a skin surface with a single small darker mark healing over, clean educational infographic style, non-graphic, no wound shown.
Lighting: Soft studio light. Color Palette: Matte Gold (#A8823D) mark tone, Warm Porcelain (#FAF4F0). Composition: Centered macro diagram. Suffixes: clean flat illustration, realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: gore, text.
```

### 19. Discromías Cutáneas (`public/images/diseases/discromias-cutaneas.jpeg`)
```text
Warm editorial photo of a soft porcelain surface with subtle uneven warm-toned patches of light, symbolizing uneven skin tone, abstract and discreet.
Lighting: Soft diffused light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered abstract light study. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### 20. Xerosis Cutánea (`public/images/diseases/xerosis-cutanea.jpeg`)
```text
Warm editorial macro photo of a dry, cracked clay-like texture transitioning into smooth porcelain, symbolizing dry skin needing hydration, fully abstract.
Lighting: Soft warm light. Color Palette: Warm Porcelain (#FAF4F0), Matte Gold (#A8823D) accent. Composition: Centered macro texture study. Suffixes: high-fidelity macro photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### 21. Alteraciones de la Barrera Cutánea (`public/images/diseases/alteraciones-barrera-cutanea.jpeg`)
```text
3D schematic illustration of layered skin barrier structure with a subtle gap highlighted, clean educational diagram style, non-graphic.
Lighting: Soft studio lighting. Color Palette: Deep Bottle Green (#1F3B32) layers, Matte Gold (#A8823D) highlight, Warm Porcelain (#FAF4F0). Composition: Centered layered cross-section. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: gore, text.
```

### 22. Seborrea Facial (`public/images/diseases/seborrea-facial.jpeg`)
```text
Warm editorial photo of a glossy water droplet on a soft porcelain surface, symbolizing oily skin shine, elegant and abstract, no skin shown.
Lighting: Soft warm studio light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered macro shot. Suffixes: high-fidelity macro photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### 23. Dilatación de Poros (`public/images/diseases/dilatacion-poros.jpeg`)
```text
3D abstract illustration of a skin surface texture showing slightly enlarged pore openings in a fine grid, clean editorial infographic tone, non-graphic.
Lighting: Soft studio light. Color Palette: Deep Bottle Green (#1F3B32), Warm Porcelain (#FAF4F0). Composition: Centered abstract texture. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### 24. Acné Comedoniano (`public/images/diseases/acne-comedoniano.jpeg`)
```text
3D schematic illustration of a hair follicle cross-section with a small blocked pore, clean educational textbook style, non-graphic, no visible lesion.
Lighting: Soft studio lighting. Color Palette: Matte Gold (#A8823D) follicle tone, Deep Bottle Green (#1F3B32) outline, Warm Porcelain (#FAF4F0). Composition: Centered macro cross-section. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: gore, text.
```

### 25. Alteraciones de la Textura Cutánea (`public/images/diseases/alteraciones-textura-cutanea.jpeg`)
```text
3D abstract illustration of a skin surface showing subtle uneven relief rendered in soft gold tones, clean editorial infographic tone, non-graphic.
Lighting: Soft studio light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered abstract relief texture. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### 26. Hipotrofia Labial (`public/images/diseases/hipotrofia-labial.jpeg`)
```text
Warm editorial close-up photo of lips in soft natural light, discreet and elegant framing, calm expression, no explicit content.
Lighting: Soft natural light. Color Palette: Deep Bottle Green (#1F3B32), Warm Porcelain (#FAF4F0). Composition: Centered close-up. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### 27. Asimetrías Faciales y Labiales (`public/images/diseases/asimetrias-faciales-labiales.jpeg`)
```text
Warm editorial photo of a face split softly by directional light into two balanced halves, symbolizing facial symmetry and harmony, elegant and abstract.
Lighting: Warm directional light. Color Palette: Deep Bottle Green (#1F3B32), Matte Gold (#A8823D) rim light. Composition: Centered symmetrical portrait. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### 28. Envejecimiento de la Región Perioral (`public/images/diseases/envejecimiento-region-perioral.jpeg`)
```text
Warm editorial close-up photo of a calm, composed mouth and lower face area in soft natural light, elegant and discreet framing.
Lighting: Soft natural light. Color Palette: Deep Bottle Green (#1F3B32), Warm Porcelain (#FAF4F0). Composition: Centered lower-face portrait. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### 29. Adiposidad Localizada Corporal (`public/images/diseases/adiposidad-localizada-corporal.jpeg`)
```text
Warm editorial photo of soft draped fabric in warm porcelain and gold tones, symbolizing body contouring and localized fat, fully abstract, no body shown.
Lighting: Soft diffused light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered abstract drape. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, text, watermark.
```

### 30. Laxitud Cutánea Corporal (`public/images/diseases/laxitud-cutanea-corporal.jpeg`)
```text
Warm editorial photo of a soft, gently draped linen fabric with subtle folds in warm porcelain tones, symbolizing body skin firmness, fully abstract, no body shown.
Lighting: Soft diffused light. Color Palette: Deep Bottle Green (#1F3B32), Warm Porcelain (#FAF4F0). Composition: Centered abstract fabric study. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, text, watermark.
```

---

## 💆 SECCIÓN 2: PROMPTS PARA TRATAMIENTOS (78)

**Nota de uso:** los tratamientos corporales (HIFU / Radiofrecuencia / Radiofrecuencia + Ultra / Ultracavitación) comparten la misma tecnología entre zonas — el prompt base se repite variando solo la zona corporal mencionada, igual que haría un banco de fotos editorial real para un menú de 78 tratamientos.

### BIOESTIMULADORES

#### 1. Bioestimulación con Juvelook (`public/images/services/bioestimulacion-juvelook.jpeg`)
```text
3D abstract illustration of fine collagen fiber strands rendered in warm gold tones over a porcelain background, clean editorial medical infographic tone, non-graphic.
Lighting: Soft warm light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered abstract weave. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: needles, text, watermark.
```

#### 2. Bioestimulación con Radiesse (`public/images/services/bioestimulacion-radiesse.jpeg`)
```text
Clean 3D product-style illustration of soft calcium microsphere particles suspended in a translucent gel droplet, medical infographic tone, no syringe shown.
Lighting: Soft studio light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered product shot. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: needles, text, watermark.
```

#### 3. Bioestimulación con Sculptra (`public/images/services/bioestimulacion-sculptra.jpeg`)
```text
3D abstract illustration of interwoven collagen fiber strands building density gradually, rendered in warm gold tones, clean editorial medical infographic tone.
Lighting: Soft warm light. Color Palette: Deep Bottle Green (#1F3B32) accent, Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered abstract weave. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### FACIALES

#### 4. Hidrodermoabrasión — Limpieza Facial (`public/images/services/hidrodermoabrasion-limpieza-facial.jpeg`)
```text
Discreet editorial photo of a clean beauty-lab treatment room with a gentle water-infusion device resting on a tray, soft focused light, no patient shown.
Lighting: Warm clinical-editorial light. Color Palette: Deep Bottle Green (#1F3B32), Warm Porcelain (#FAF4F0). Composition: Centered room/product shot. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

#### 5. Hidrodermoabrasión — Piel Seca (`public/images/services/hidrodermoabrasion-piel-seca.jpeg`)
```text
Warm editorial macro photo of a water droplet absorbing into a soft porcelain surface, symbolizing deep hydration infusion, elegant and abstract.
Lighting: Soft diffused light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered macro shot. Suffixes: high-fidelity macro photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

#### 6. Hidrodermoabrasión — Piel Grasa (`public/images/services/hidrodermoabrasion-piel-grasa.jpeg`)
```text
Warm editorial flat-lay photo of a clean glass suction wand beside a soft porcelain dish, symbolizing deep pore cleansing, elegant apothecary styling.
Lighting: Soft warm studio light. Color Palette: Deep Bottle Green (#1F3B32), Warm Porcelain (#FAF4F0). Composition: Centered flat-lay. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

#### 7. Hidrodermoabrasión — Hiperpigmentación (`public/images/services/hidrodermoabrasion-hiperpigmentacion.jpeg`)
```text
Warm editorial photo of soft golden light passing through a porcelain surface with subtle warm patches, symbolizing brightening treatment, abstract and elegant.
Lighting: Soft warm light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered abstract light study. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

#### 8. Espículas Acné SQT (`public/images/services/espiculas-acne-sqt.jpeg`)
```text
3D abstract illustration of fine micro-channels across a skin surface rendered as a delicate grid pattern, clean editorial medical infographic tone, non-graphic.
Lighting: Soft studio light. Color Palette: Deep Bottle Green (#1F3B32) grid, Warm Porcelain (#FAF4F0) background. Composition: Centered abstract pattern. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: needles in close-up, blood, text.
```

#### 9. Espículas Despigmentante SQT (`public/images/services/espiculas-despigmentante-sqt.jpeg`)
```text
3D abstract illustration of fine micro-channels across a skin surface rendered in warm gold grid pattern, symbolizing brightening infusion, clean infographic tone.
Lighting: Soft studio light. Color Palette: Matte Gold (#A8823D) grid, Warm Porcelain (#FAF4F0). Composition: Centered abstract pattern. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: needles in close-up, blood, text.
```

#### 10. Espículas Antiedad SQT (`public/images/services/espiculas-antiedad-sqt.jpeg`)
```text
3D abstract illustration of fine micro-channels across a skin surface rendered as a delicate gold grid pattern over green accent lines, clean infographic tone.
Lighting: Soft studio light. Color Palette: Matte Gold (#A8823D), Deep Bottle Green (#1F3B32) accent, Warm Porcelain (#FAF4F0). Composition: Centered abstract pattern. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: needles in close-up, blood, text.
```

### INYECTABLES

#### 11. Profhilo (`public/images/services/profhilo.jpeg`)
```text
Clean 3D product-style illustration of a single translucent gel droplet with soft internal glow, resting on a porcelain surface, medical infographic tone, no syringe shown.
Lighting: Soft studio light. Color Palette: Matte Gold (#A8823D) glow, Warm Porcelain (#FAF4F0). Composition: Centered product shot, generous negative space. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: needles, text, watermark.
```

#### 12. Mesoterapia Periocular (Inbiotec Amber) (`public/images/services/mesoterapia-periocular-inbiotec-amber.jpeg`)
```text
Warm editorial close-up photo of a woman's calm, well-rested eye area in soft natural light, elegant and discreet, symbolizing a refreshed look.
Lighting: Soft natural light. Color Palette: Deep Bottle Green (#1F3B32), Warm Porcelain (#FAF4F0). Composition: Centered eye-area portrait. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: needles, text, watermark.
```

#### 13. Mesoterapia Periocular (NCTF) (`public/images/services/mesoterapia-periocular-nctf.jpeg`)
```text
Warm editorial close-up photo of a bright, luminous eye area in soft golden light, elegant and discreet, symbolizing revitalized skin.
Lighting: Warm golden light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered eye-area portrait. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: needles, text, watermark.
```

#### 14. PDRN Remedium (`public/images/services/pdrn-remedium.jpeg`)
```text
3D abstract illustration of delicate regenerative strands weaving together over a porcelain background, clean editorial medical infographic tone, non-graphic.
Lighting: Soft warm light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered abstract weave. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: needles, text, watermark.
```

#### 15. Luhilo (`public/images/services/luhilo.jpeg`)
```text
Warm editorial macro photo of a luminous water droplet resting on a soft porcelain petal, symbolizing deep hydration, elegant and discreet.
Lighting: Soft diffused light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered macro shot. Suffixes: high-fidelity macro photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: needles, text, watermark.
```

#### 16. Filler Rejeunesse (`public/images/services/filler-rejeunesse.jpeg`)
```text
Clean 3D product-style illustration of a translucent gel droplet symbolizing hyaluronic acid filler, resting on a soft porcelain surface, no syringe shown.
Lighting: Soft studio light. Color Palette: Matte Gold (#A8823D) droplet highlight, Warm Porcelain (#FAF4F0). Composition: Centered product shot. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: needles, text, watermark.
```

#### 17. Filler Restylane (`public/images/services/filler-restylane.jpeg`)
```text
Clean 3D product-style illustration of a smooth translucent gel droplet with a soft green-gold reflection, medical infographic tone, no syringe shown.
Lighting: Soft studio light. Color Palette: Deep Bottle Green (#1F3B32) reflection, Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered product shot. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: needles, text, watermark.
```

#### 18. Toxina Botulínica (`public/images/services/toxina-botulinica.jpeg`)
```text
Warm editorial photo of a clean beauty-lab consultation desk with a soft focus mirror and skincare tools arranged elegantly, no needles or instruments in close-up, calm professional tone.
Lighting: Warm studio light. Color Palette: Deep Bottle Green (#1F3B32), Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered flat-lay. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: needles, text, watermark.
```

#### 19. Toxina Botulínica (Bruxismo) (`public/images/services/toxina-botulinica-bruxismo.jpeg`)
```text
Warm editorial close-up photo of a calm jawline in soft profile light, relaxed expression, symbolizing release of jaw tension, discreet framing.
Lighting: Soft warm light. Color Palette: Deep Bottle Green (#1F3B32), Warm Porcelain (#FAF4F0). Composition: Centered profile. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: needles, text, watermark.
```

#### 20. Lipoenzimas Rostro (`public/images/services/lipoenzimas-rostro.jpeg`)
```text
Warm editorial photo of a defined jawline silhouette in elegant profile light, symbolizing facial contour definition, discreet and abstract.
Lighting: Warm rim light. Color Palette: Deep Bottle Green (#1F3B32), Matte Gold (#A8823D) rim highlight. Composition: Centered profile silhouette. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: needles, text, watermark.
```

### APARATOLOGÍA FACIAL

#### 21. Radiofrecuencia Facial (`public/images/services/radiofrecuencia-facial.jpeg`)
```text
Discreet editorial photo of a calm beauty-lab treatment room with soft focused light and a clean reclined treatment chair, no patient or device shown, elegant and precise tone.
Lighting: Warm clinical-editorial light. Color Palette: Deep Bottle Green (#1F3B32), Warm Porcelain (#FAF4F0). Composition: Centered room shot. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

#### 22. HIFU 1/3 Inferior (`public/images/services/hifu-tercio-inferior.jpeg`)
```text
Warm editorial photo of a defined jawline and lower face in soft side light, elegant and composed, symbolizing firmness, discreet framing.
Lighting: Warm side light. Color Palette: Deep Bottle Green (#1F3B32), Warm Porcelain (#FAF4F0). Composition: Centered lower-face profile. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

#### 23. HIFU Periocular (`public/images/services/hifu-periocular.jpeg`)
```text
Warm editorial close-up photo of a calm, firm eye area in soft natural light, elegant and discreet, symbolizing lifted firmness.
Lighting: Soft natural light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered eye-area portrait. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

#### 24. HIFU 1/3 Superior (`public/images/services/hifu-tercio-superior.jpeg`)
```text
Warm editorial photo of a lifted brow and smooth forehead in soft overhead light, elegant and composed, discreet framing.
Lighting: Soft overhead light. Color Palette: Deep Bottle Green (#1F3B32), Warm Porcelain (#FAF4F0). Composition: Centered upper-face portrait. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

#### 25. HIFU Full Face (`public/images/services/hifu-full-face.jpeg`)
```text
Warm editorial portrait of a calm, composed face in soft balanced studio light, symbolizing overall facial firmness, elegant framing.
Lighting: Soft balanced studio light. Color Palette: Deep Bottle Green (#1F3B32), Matte Gold (#A8823D) accent, Warm Porcelain (#FAF4F0). Composition: Centered portrait. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

#### 26. HIFU Full Face + Cuello (`public/images/services/hifu-full-face-cuello.jpeg`)
```text
Warm editorial portrait of a calm, composed face and neck in soft balanced studio light, symbolizing cervicofacial firmness, elegant framing.
Lighting: Soft balanced studio light. Color Palette: Deep Bottle Green (#1F3B32), Warm Porcelain (#FAF4F0). Composition: Centered portrait including neck. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

#### 27. HIFU Cuello (`public/images/services/hifu-cuello.jpeg`)
```text
Warm editorial photo of a graceful neck and jawline in soft side light, elegant and composed, symbolizing firmness, discreet framing.
Lighting: Warm side light. Color Palette: Deep Bottle Green (#1F3B32), Warm Porcelain (#FAF4F0). Composition: Centered neck profile. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

#### 28. HIFU Papada (`public/images/services/hifu-papada.jpeg`)
```text
Warm editorial photo of a defined jawline without papada, soft side light, elegant and composed, discreet framing.
Lighting: Warm side light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered jawline profile. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

#### 29. Radiofrecuencia Activo (Facial + Ultrasonido) (`public/images/services/radiofrecuencia-activo-ultrasonido.jpeg`)
```text
Discreet editorial photo of a beauty-lab treatment room with two soft light sources layered, symbolizing a combined dual-energy treatment, elegant and precise.
Lighting: Layered warm studio light. Color Palette: Deep Bottle Green (#1F3B32), Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered room shot. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

#### 30. Radiofrecuencia Fraccionada Sin Agujas (Periocular) (`public/images/services/radiofrecuencia-fraccionada-periocular.jpeg`)
```text
3D abstract illustration of a fine fractional grid of energy points over the eye area, clean editorial infographic tone, non-graphic, no needles.
Lighting: Soft studio light. Color Palette: Matte Gold (#A8823D) grid, Warm Porcelain (#FAF4F0). Composition: Centered abstract pattern. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: needles, text, watermark.
```

#### 31. Radiofrecuencia Fraccionada Sin Agujas (Facial) (`public/images/services/radiofrecuencia-fraccionada-facial.jpeg`)
```text
3D abstract illustration of a fine fractional grid of energy points over a facial skin surface, clean editorial infographic tone, non-graphic, no needles.
Lighting: Soft studio light. Color Palette: Deep Bottle Green (#1F3B32) grid, Warm Porcelain (#FAF4F0). Composition: Centered abstract pattern. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: needles, text, watermark.
```

### PEELINGS

#### 32. Peeling con Phen-TCA (`public/images/services/peeling-phen-tca.jpeg`)
```text
Warm editorial flat-lay photo of a glass skincare bottle and soft porcelain dish, symbolizing an intensive clinical exfoliation treatment, elegant apothecary styling.
Lighting: Soft warm studio light. Color Palette: Deep Bottle Green (#1F3B32), Warm Porcelain (#FAF4F0). Composition: Centered flat-lay. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

#### 33. Peeling Periocular (Mesopeel MD Periocular) (`public/images/services/peeling-periocular-mesopeel.jpeg`)
```text
Warm editorial close-up photo of a delicate, calm eye area in soft natural light, elegant and discreet, symbolizing gentle renewal.
Lighting: Soft natural light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered eye-area portrait. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

#### 34. Peeling Despigmentante Melanostop Tranex (`public/images/services/peeling-despigmentante-melanostop-tranex.jpeg`)
```text
Warm editorial flat-lay photo of a small amber glass bottle beside a soft porcelain dish, symbolizing a targeted brightening treatment, elegant apothecary styling.
Lighting: Soft warm studio light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered flat-lay. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

#### 35. Peeling Superficial Piel Grasa / Acné (`public/images/services/peeling-superficial-grasa-acne.jpeg`)
```text
Warm editorial flat-lay photo of a clean glass skincare bottle beside fresh citrus slices, symbolizing a clarifying exfoliation treatment, elegant styling.
Lighting: Soft warm studio light. Color Palette: Deep Bottle Green (#1F3B32), Warm Porcelain (#FAF4F0). Composition: Centered flat-lay. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

#### 36. Peeling Superficial Iluminador (`public/images/services/peeling-superficial-iluminador.jpeg`)
```text
Warm editorial macro photo of soft golden light reflecting off a dewy porcelain surface, symbolizing radiant skin renewal, elegant and abstract.
Lighting: Warm golden light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered macro light study. Suffixes: high-fidelity macro photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

#### 37. Peeling Superficial Anti-manchas (`public/images/services/peeling-superficial-antimanchas.jpeg`)
```text
Warm editorial flat-lay photo of a glass dropper bottle beside a soft porcelain dish, symbolizing a brightening spot-treatment, elegant apothecary styling.
Lighting: Soft warm studio light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered flat-lay. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

#### 38. Peeling Superficial Anti-envejecimiento (`public/images/services/peeling-superficial-antienvejecimiento.jpeg`)
```text
Warm editorial flat-lay photo of a glass skincare bottle beside soft draped linen, symbolizing a renewing anti-aging treatment, elegant apothecary styling.
Lighting: Soft warm studio light. Color Palette: Deep Bottle Green (#1F3B32), Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered flat-lay. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

#### 39. Peeling Despigmentante Intensivo Cosmelan (`public/images/services/peeling-despigmentante-cosmelan.jpeg`)
```text
Warm editorial flat-lay photo of a signature apothecary jar and mask tool beside a porcelain dish, symbolizing an intensive brightening protocol, elegant styling.
Lighting: Soft warm studio light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered flat-lay. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

#### 40. Peeling Despigmentante Kójico (`public/images/services/peeling-despigmentante-kojico.jpeg`)
```text
Warm editorial flat-lay photo of a glass skincare bottle beside soft mushroom-toned ceramics, symbolizing a kojic-acid brightening treatment, elegant styling.
Lighting: Soft warm studio light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered flat-lay. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### MICRONEEDLING

#### 41. Microneedling Exosomas (Facial) (`public/images/services/microneedling-exosomas-facial.jpeg`)
```text
3D abstract illustration of fine micro-channels across a facial skin surface with glowing regenerative particles, clean editorial infographic tone, non-graphic.
Lighting: Soft studio light. Color Palette: Matte Gold (#A8823D) glow, Warm Porcelain (#FAF4F0). Composition: Centered abstract pattern. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: needles in close-up, blood, text.
```

#### 42. Microneedling Exosomas (Capilar) (`public/images/services/microneedling-exosomas-capilar.jpeg`)
```text
3D abstract illustration of fine micro-channels across a scalp surface with glowing regenerative particles near hair follicles, clean editorial infographic tone.
Lighting: Soft studio light. Color Palette: Deep Bottle Green (#1F3B32) accent, Matte Gold (#A8823D) glow, Warm Porcelain (#FAF4F0). Composition: Centered abstract pattern. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: needles in close-up, blood, text.
```

#### 43. Microneedling con PDRN (`public/images/services/microneedling-pdrn.jpeg`)
```text
3D abstract illustration of fine micro-channels across a skin surface with delicate regenerative strands, clean editorial infographic tone, non-graphic.
Lighting: Soft studio light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered abstract pattern. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: needles in close-up, blood, text.
```

#### 44. Microneedling Facial Cocktail Boost (`public/images/services/microneedling-cocktail-boost.jpeg`)
```text
Warm editorial flat-lay photo of several small amber vials arranged elegantly beside a porcelain dish, symbolizing a revitalizing vitamin cocktail, apothecary styling.
Lighting: Soft warm studio light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered flat-lay. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: needles, text, watermark.
```

#### 45. Microneedling Facial Hidratante (Hialurónico) (`public/images/services/microneedling-hidratante-hialuronico.jpeg`)
```text
Warm editorial macro photo of a glowing water droplet absorbing into a porcelain surface, symbolizing deep hyaluronic hydration, elegant and abstract.
Lighting: Soft diffused light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered macro shot. Suffixes: high-fidelity macro photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: needles, text, watermark.
```

#### 46. Microneedling Facial Péptidos Cobre (`public/images/services/microneedling-peptidos-cobre.jpeg`)
```text
3D abstract illustration of fine micro-channels across a skin surface with subtle copper-toned particles, clean editorial infographic tone, non-graphic.
Lighting: Soft studio light. Color Palette: Matte Gold (#A8823D) copper tone, Warm Porcelain (#FAF4F0). Composition: Centered abstract pattern. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: needles in close-up, blood, text.
```

#### 47. Microneedling Periocular Despigmentante (`public/images/services/microneedling-periocular-despigmentante.jpeg`)
```text
3D abstract illustration of fine micro-channels around the delicate eye area with subtle brightening particles, clean editorial infographic tone, non-graphic.
Lighting: Soft studio light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered abstract pattern. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: needles in close-up, blood, text.
```

### CORPORALES

#### 48. HIFU Abdomen Completo (`public/images/services/hifu-abdomen-completo.jpeg`)
```text
Discreet editorial photo of a calm beauty-lab treatment room with soft focused light and a clean reclined treatment bed, no patient or device shown, elegant tone.
Lighting: Warm clinical-editorial light. Color Palette: Deep Bottle Green (#1F3B32), Warm Porcelain (#FAF4F0). Composition: Centered room shot. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, text, watermark.
```

#### 49. HIFU Abdomen Inferior (`public/images/services/hifu-abdomen-inferior.jpeg`)
```text
Warm editorial photo of soft draped fabric in porcelain and gold tones, symbolizing targeted lower-abdomen body contouring, fully abstract, no body shown.
Lighting: Soft diffused light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered abstract drape. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, text, watermark.
```

#### 50. HIFU Abdomen y Flancos (`public/images/services/hifu-abdomen-y-flancos.jpeg`)
```text
Warm editorial photo of soft draped fabric curving around a waist-like silhouette, symbolizing abdomen and flank contouring, fully abstract, no body shown.
Lighting: Soft diffused light. Color Palette: Deep Bottle Green (#1F3B32), Warm Porcelain (#FAF4F0). Composition: Centered abstract drape. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, text, watermark.
```

#### 51. HIFU Brazos (`public/images/services/hifu-brazos.jpeg`)
```text
Warm editorial photo of soft draped fabric in an elongated form, symbolizing arm firmness treatment, fully abstract, no body shown.
Lighting: Soft diffused light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered abstract drape. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, text, watermark.
```

#### 52. HIFU Chaparreras (`public/images/services/hifu-chaparreras.jpeg`)
```text
Warm editorial photo of soft draped fabric curving outward, symbolizing outer-thigh contour treatment, fully abstract, no body shown.
Lighting: Soft diffused light. Color Palette: Deep Bottle Green (#1F3B32), Warm Porcelain (#FAF4F0). Composition: Centered abstract drape. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, text, watermark.
```

#### 53. HIFU Espalda Baja (`public/images/services/hifu-espalda-baja.jpeg`)
```text
Warm editorial photo of soft draped fabric low on a reclined silhouette, symbolizing lower-back firmness treatment, fully abstract, no body shown.
Lighting: Soft diffused light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered abstract drape. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, text, watermark.
```

#### 54. HIFU Espalda Alta (`public/images/services/hifu-espalda-alta.jpeg`)
```text
Warm editorial photo of soft draped fabric high on a reclined silhouette, symbolizing upper-back firmness treatment, fully abstract, no body shown.
Lighting: Soft diffused light. Color Palette: Deep Bottle Green (#1F3B32), Warm Porcelain (#FAF4F0). Composition: Centered abstract drape. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, text, watermark.
```

#### 55. HIFU Espalda Completa (`public/images/services/hifu-espalda-completa.jpeg`)
```text
Warm editorial photo of a long soft draped fabric panel spanning a reclined silhouette, symbolizing full-back firmness treatment, fully abstract, no body shown.
Lighting: Soft diffused light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered abstract drape. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, text, watermark.
```

#### 56. HIFU Flancos (`public/images/services/hifu-flancos.jpeg`)
```text
Warm editorial photo of soft draped fabric curving along the sides of a waist-like silhouette, symbolizing flank contouring treatment, fully abstract.
Lighting: Soft diffused light. Color Palette: Deep Bottle Green (#1F3B32), Warm Porcelain (#FAF4F0). Composition: Centered abstract drape. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, text, watermark.
```

#### 57. HIFU Glúteos (`public/images/services/hifu-gluteos.jpeg`)
```text
Warm editorial photo of soft rounded draped fabric, symbolizing gluteal firmness treatment, fully abstract, no body shown.
Lighting: Soft diffused light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered abstract drape. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, text, watermark.
```

#### 58. HIFU Muslos Completos (`public/images/services/hifu-muslos-completos.jpeg`)
```text
Warm editorial photo of a long soft draped fabric panel, symbolizing full-thigh firmness treatment, fully abstract, no body shown.
Lighting: Soft diffused light. Color Palette: Deep Bottle Green (#1F3B32), Warm Porcelain (#FAF4F0). Composition: Centered abstract drape. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, text, watermark.
```

#### 59. HIFU Muslos Internos (`public/images/services/hifu-muslos-internos.jpeg`)
```text
Warm editorial photo of soft draped fabric gently gathered inward, symbolizing inner-thigh firmness treatment, fully abstract, no body shown.
Lighting: Soft diffused light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered abstract drape. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, text, watermark.
```

#### 60. Radiofrecuencia Abdomen Completo (`public/images/services/radiofrecuencia-abdomen-completo.jpeg`)
```text
Warm editorial photo of soft draped fabric in porcelain and gold tones curving around a waist-like silhouette, symbolizing abdomen tightening, fully abstract.
Lighting: Soft diffused light. Color Palette: Deep Bottle Green (#1F3B32), Warm Porcelain (#FAF4F0). Composition: Centered abstract drape. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, text, watermark.
```

#### 61. Radiofrecuencia Brazos (`public/images/services/radiofrecuencia-brazos.jpeg`)
```text
Warm editorial photo of soft draped fabric in an elongated form, symbolizing arm tightening treatment, fully abstract, no body shown.
Lighting: Soft diffused light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered abstract drape. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, text, watermark.
```

#### 62. Radiofrecuencia Chaparreras (`public/images/services/radiofrecuencia-chaparreras.jpeg`)
```text
Warm editorial photo of soft draped fabric curving outward, symbolizing outer-thigh tightening treatment, fully abstract, no body shown.
Lighting: Soft diffused light. Color Palette: Deep Bottle Green (#1F3B32), Warm Porcelain (#FAF4F0). Composition: Centered abstract drape. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, text, watermark.
```

#### 63. Radiofrecuencia Espalda Completa (`public/images/services/radiofrecuencia-espalda-completa.jpeg`)
```text
Warm editorial photo of a long soft draped fabric panel spanning a reclined silhouette, symbolizing full-back tightening treatment, fully abstract.
Lighting: Soft diffused light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered abstract drape. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, text, watermark.
```

#### 64. Radiofrecuencia Muslos Completos (`public/images/services/radiofrecuencia-muslos-completos.jpeg`)
```text
Warm editorial photo of a long soft draped fabric panel, symbolizing full-thigh tightening treatment, fully abstract, no body shown.
Lighting: Soft diffused light. Color Palette: Deep Bottle Green (#1F3B32), Warm Porcelain (#FAF4F0). Composition: Centered abstract drape. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, text, watermark.
```

#### 65. Radiofrecuencia Muslos Internos (`public/images/services/radiofrecuencia-muslos-internos.jpeg`)
```text
Warm editorial photo of soft draped fabric gently gathered inward, symbolizing inner-thigh tightening treatment, fully abstract, no body shown.
Lighting: Soft diffused light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered abstract drape. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, text, watermark.
```

#### 66. Radiofrecuencia + Ultra Abdomen Completo (`public/images/services/radiofrecuencia-ultra-abdomen-completo.jpeg`)
```text
Warm editorial photo of two soft light sources layered over draped fabric around a waist-like silhouette, symbolizing a combined dual-energy abdomen treatment.
Lighting: Layered warm studio light. Color Palette: Deep Bottle Green (#1F3B32), Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered abstract drape. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, text, watermark.
```

#### 67. Radiofrecuencia + Ultra Brazos (`public/images/services/radiofrecuencia-ultra-brazos.jpeg`)
```text
Warm editorial photo of two soft light sources layered over elongated draped fabric, symbolizing a combined dual-energy arm treatment, fully abstract.
Lighting: Layered warm studio light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered abstract drape. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, text, watermark.
```

#### 68. Radiofrecuencia + Ultra Chaparreras (`public/images/services/radiofrecuencia-ultra-chaparreras.jpeg`)
```text
Warm editorial photo of two soft light sources layered over outward-curving draped fabric, symbolizing a combined dual-energy thigh treatment, fully abstract.
Lighting: Layered warm studio light. Color Palette: Deep Bottle Green (#1F3B32), Warm Porcelain (#FAF4F0). Composition: Centered abstract drape. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, text, watermark.
```

#### 69. Radiofrecuencia + Ultra Espalda Completa (`public/images/services/radiofrecuencia-ultra-espalda-completa.jpeg`)
```text
Warm editorial photo of two soft light sources layered over a long draped fabric panel, symbolizing a combined dual-energy full-back treatment, fully abstract.
Lighting: Layered warm studio light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered abstract drape. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, text, watermark.
```

#### 70. Radiofrecuencia + Ultra Muslos Completos (`public/images/services/radiofrecuencia-ultra-muslos-completos.jpeg`)
```text
Warm editorial photo of two soft light sources layered over a long draped fabric panel, symbolizing a combined dual-energy full-thigh treatment, fully abstract.
Lighting: Layered warm studio light. Color Palette: Deep Bottle Green (#1F3B32), Warm Porcelain (#FAF4F0). Composition: Centered abstract drape. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, text, watermark.
```

#### 71. Radiofrecuencia + Ultra Muslos Internos (`public/images/services/radiofrecuencia-ultra-muslos-internos.jpeg`)
```text
Warm editorial photo of two soft light sources layered over gently gathered draped fabric, symbolizing a combined dual-energy inner-thigh treatment, abstract.
Lighting: Layered warm studio light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered abstract drape. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, text, watermark.
```

#### 72. Lipoenzimas Corporal (`public/images/services/lipoenzimas-corporal.jpeg`)
```text
Warm editorial photo of soft draped fabric with a gentle dissolving light gradient, symbolizing localized fat reduction, fully abstract, no body shown.
Lighting: Soft warm light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered abstract drape. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, text, watermark.
```

#### 73. Ultracavitación Abdomen Completo (`public/images/services/ultracavitacion-abdomen-completo.jpeg`)
```text
Warm editorial photo of soft draped fabric with a subtle rippling water-like texture around a waist-like silhouette, symbolizing cavitation technology, abstract.
Lighting: Cool-warm balanced studio light. Color Palette: Deep Bottle Green (#1F3B32), Warm Porcelain (#FAF4F0). Composition: Centered abstract drape. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, text, watermark.
```

#### 74. Ultracavitación Brazos (`public/images/services/ultracavitacion-brazos.jpeg`)
```text
Warm editorial photo of soft draped fabric with a subtle rippling water-like texture, symbolizing cavitation technology for arms, fully abstract.
Lighting: Cool-warm balanced studio light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered abstract drape. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, text, watermark.
```

#### 75. Ultracavitación Chaparreras (`public/images/services/ultracavitacion-chaparreras.jpeg`)
```text
Warm editorial photo of soft draped fabric with a subtle rippling water-like texture curving outward, symbolizing cavitation for outer thighs, abstract.
Lighting: Cool-warm balanced studio light. Color Palette: Deep Bottle Green (#1F3B32), Warm Porcelain (#FAF4F0). Composition: Centered abstract drape. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, text, watermark.
```

#### 76. Ultracavitación Espalda Completa (`public/images/services/ultracavitacion-espalda-completa.jpeg`)
```text
Warm editorial photo of a long soft draped fabric panel with a subtle rippling water-like texture, symbolizing cavitation for the full back, abstract.
Lighting: Cool-warm balanced studio light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered abstract drape. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, text, watermark.
```

#### 77. Ultracavitación Muslos Completos (`public/images/services/ultracavitacion-muslos-completos.jpeg`)
```text
Warm editorial photo of a long soft draped fabric panel with a subtle rippling water-like texture, symbolizing cavitation for full thighs, fully abstract.
Lighting: Cool-warm balanced studio light. Color Palette: Deep Bottle Green (#1F3B32), Warm Porcelain (#FAF4F0). Composition: Centered abstract drape. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, text, watermark.
```

#### 78. Ultracavitación Muslos Internos (`public/images/services/ultracavitacion-muslos-internos.jpeg`)
```text
Warm editorial photo of soft draped fabric with a subtle rippling water-like texture gently gathered inward, symbolizing cavitation for inner thighs, abstract.
Lighting: Cool-warm balanced studio light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered abstract drape. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, text, watermark.
```

---

## ⚠️ SECCIÓN 3: PROMPTS PARA SÍNTOMAS (15)

### 1. Líneas de Expresión y Arrugas (`public/images/symptoms/lineas-expresion-arrugas.jpeg`)
```text
Warm editorial photo of a woman smiling gently in soft natural light, authentic and elegant expression, discreet framing, no exaggerated close-up.
Lighting: Soft natural light. Color Palette: Deep Bottle Green (#1F3B32), Warm Porcelain (#FAF4F0). Composition: Centered portrait. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### 2. Flacidez Facial y Pérdida de Firmeza (`public/images/symptoms/flacidez-facial-perdida-firmeza.jpeg`)
```text
Warm editorial photo of a woman gently resting her hand against her cheek, calm and composed expression, soft natural light, discreet framing.
Lighting: Soft natural light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered, discreet portrait. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### 3. Ojeras Oscuras o Pigmentadas (`public/images/symptoms/ojeras-oscuras-pigmentadas.jpeg`)
```text
Warm editorial close-up photo of a tired but composed eye area softly lit, discreet and dignified, symbolizing the concern without exaggeration.
Lighting: Soft natural light. Color Palette: Deep Bottle Green (#1F3B32), Warm Porcelain (#FAF4F0). Composition: Centered eye-area portrait. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### 4. Hundimiento de Ojeras (`public/images/symptoms/hundimiento-ojeras.jpeg`)
```text
3D anatomical schematic illustration of a shallow tear-trough shadow beneath the eye socket, clean educational diagram style, non-graphic.
Lighting: Soft studio lighting. Color Palette: Matte Gold (#A8823D), Deep Bottle Green (#1F3B32) outline, Warm Porcelain (#FAF4F0). Composition: Centered macro diagram. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: gore, text.
```

### 5. Mirada Cansada (Región Periocular) (`public/images/symptoms/mirada-cansada-periocular.jpeg`)
```text
Warm editorial photo of a woman gently closing her eyes in soft morning light, serene expression, symbolizing rest and renewal, discreet framing.
Lighting: Warm soft morning light. Color Palette: Deep Bottle Green (#1F3B32), Warm Porcelain (#FAF4F0). Composition: Centered portrait. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### 6. Manchas Faciales e Hiperpigmentación (`public/images/symptoms/manchas-faciales-hiperpigmentacion.jpeg`)
```text
Warm editorial photo of a woman looking thoughtfully into a soft-focus mirror in natural light, calm and composed, discreet framing, no skin close-up.
Lighting: Soft natural light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered, mirror reflection framing. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### 7. Acné, Brotes y Cicatrices (`public/images/symptoms/acne-brotes-cicatrices.jpeg`)
```text
Warm editorial photo of a simple skincare routine flat-lay with soft porcelain tones, symbolizing gentle skin care, discreet and abstract, no skin shown.
Lighting: Soft warm studio light. Color Palette: Deep Bottle Green (#1F3B32), Warm Porcelain (#FAF4F0). Composition: Centered flat-lay. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### 8. Piel Opaca o Deshidratada (`public/images/symptoms/piel-opaca-deshidratada.jpeg`)
```text
Warm editorial macro photo of a water droplet resting on a soft porcelain surface, symbolizing hydration and luminosity, elegant and abstract.
Lighting: Soft diffused light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered macro shot. Suffixes: high-fidelity macro photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### 9. Armonización Facial y Definición del Rostro (`public/images/symptoms/armonizacion-facial-definicion.jpeg`)
```text
Warm editorial photo of a woman's jawline in elegant profile light, calm and confident expression, symbolizing facial definition, discreet framing.
Lighting: Warm rim light. Color Palette: Deep Bottle Green (#1F3B32), Matte Gold (#A8823D) rim highlight. Composition: Centered profile. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### 10. Poros Dilatados (`public/images/symptoms/poros-dilatados.jpeg`)
```text
3D abstract illustration of a smooth skin surface texture rendered as a soft fine grid, clean editorial infographic tone, non-graphic.
Lighting: Soft studio light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered abstract texture. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### 11. Pérdida de Volumen y Asimetría Labial (`public/images/symptoms/perdida-volumen-labial.jpeg`)
```text
Warm editorial close-up photo of lips in soft natural light with a calm, elegant expression, discreet and tasteful framing.
Lighting: Soft natural light. Color Palette: Deep Bottle Green (#1F3B32), Warm Porcelain (#FAF4F0). Composition: Centered close-up. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### 12. Papada y Acumulación Submentoniana (`public/images/symptoms/papada-flacida.jpeg`)
```text
Warm editorial photo of a woman's neck and jawline in soft side light, elegant and composed, discreet framing, no explicit close-up.
Lighting: Soft warm light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered profile. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### 13. Grasa Localizada Corporal (`public/images/symptoms/grasa-localizada-corporal.jpeg`)
```text
Warm editorial photo of soft draped fabric in porcelain and gold tones, symbolizing body contouring care, fully abstract, no body shown.
Lighting: Soft diffused light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered abstract drape. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, text, watermark.
```

### 14. Flacidez Corporal y Celulitis (`public/images/symptoms/flacidez-corporal-celulitis.jpeg`)
```text
Warm editorial photo of a soft textured linen fabric in warm porcelain tones, symbolizing skin texture and body care, fully abstract, no body shown.
Lighting: Soft diffused light. Color Palette: Deep Bottle Green (#1F3B32), Warm Porcelain (#FAF4F0). Composition: Centered abstract texture. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, text, watermark.
```

### 15. Textura Irregular de la Piel (`public/images/symptoms/textura-irregular-piel.jpeg`)
```text
3D abstract illustration of a skin surface showing subtle uneven texture rendered as soft gold-toned relief, clean editorial infographic tone, non-graphic.
Lighting: Soft studio light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered abstract relief texture. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```
