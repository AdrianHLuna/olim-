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
Tono: Sofisticado, cálido y preciso — editorial de revista de belleza, nunca clínico-frío ni genérico de spa低-costo.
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

## 🌿 SECCIÓN 1: PROMPTS PARA CONDICIONES (15)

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

## 💆 SECCIÓN 2: PROMPTS PARA TRATAMIENTOS (10)

### 1. Toxina Botulínica (`public/images/services/toxina-botulinica.jpeg`)
```text
Warm editorial photo of a clean beauty-lab consultation desk with a soft focus mirror and skincare tools arranged elegantly, no needles or instruments in close-up, calm professional tone.
Lighting: Warm studio light. Color Palette: Deep Bottle Green (#1F3B32), Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered flat-lay. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: needles, text, watermark.
```

### 2. Rellenos de Ácido Hialurónico (`public/images/services/rellenos-acido-hialuronico.jpeg`)
```text
Clean 3D product-style illustration of a translucent gel droplet symbolizing hyaluronic acid, resting on a soft porcelain surface, medical infographic tone, no syringe shown.
Lighting: Soft studio light. Color Palette: Matte Gold (#A8823D) droplet highlight, Warm Porcelain (#FAF4F0) background. Composition: Centered product shot, generous negative space. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: needles, text, watermark.
```

### 3. Bioestimuladores de Colágeno (`public/images/services/bioestimuladores-colageno.jpeg`)
```text
3D abstract illustration of interwoven collagen fiber strands rendered elegantly in warm gold tones over a porcelain background, clean editorial medical infographic tone.
Lighting: Soft warm light. Color Palette: Matte Gold (#A8823D), Deep Bottle Green (#1F3B32) accent, Warm Porcelain (#FAF4F0). Composition: Centered abstract weave. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### 4. Tratamiento Integral de Ojeras (`public/images/services/tratamiento-integral-ojeras.jpeg`)
```text
Warm editorial close-up photo of a woman's calm, well-rested eye area in soft natural light, elegant and discreet, symbolizing a refreshed look.
Lighting: Soft natural light. Color Palette: Deep Bottle Green (#1F3B32), Warm Porcelain (#FAF4F0). Composition: Centered eye-area portrait. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### 5. HIFU (Ultrasonido Focalizado) (`public/images/services/hifu-ultrasonido-focalizado.jpeg`)
```text
Discreet editorial photo of a calm beauty-lab treatment room with soft focused light and a clean reclined treatment chair, no patient or device shown, elegant and precise tone.
Lighting: Warm clinical-editorial light. Color Palette: Deep Bottle Green (#1F3B32), Warm Porcelain (#FAF4F0). Composition: Centered room shot. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### 6. Biomicroneedling con Espículas SQT (`public/images/services/biomicroneedling-espiculas-sqt.jpeg`)
```text
3D abstract illustration of fine micro-channels across a skin surface rendered as a delicate gold grid pattern, clean editorial medical infographic tone, non-graphic.
Lighting: Soft studio light. Color Palette: Matte Gold (#A8823D) grid, Warm Porcelain (#FAF4F0) background. Composition: Centered abstract pattern. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: needles in close-up, blood, text.
```

### 7. Peeling Químico (`public/images/services/peeling-quimico.jpeg`)
```text
Warm editorial flat-lay photo of a glass skincare bottle and soft porcelain dish, symbolizing a clinical exfoliation treatment, elegant apothecary styling, no skin shown.
Lighting: Soft warm studio light. Color Palette: Matte Gold (#A8823D), Deep Bottle Green (#1F3B32), Warm Porcelain (#FAF4F0). Composition: Centered flat-lay. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### 8. Hilos Tensores (`public/images/services/hilos-tensores.jpeg`)
```text
Clean 3D abstract illustration of fine thread-like lines gently lifting a soft facial contour silhouette, elegant editorial infographic tone, non-graphic, no needles.
Lighting: Soft studio light. Color Palette: Deep Bottle Green (#1F3B32) silhouette, Matte Gold (#A8823D) thread accent, Warm Porcelain (#FAF4F0). Composition: Centered silhouette diagram. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: needles, gore, text.
```

### 9. Mesoterapia Facial / Skinbooster (`public/images/services/mesoterapia-facial-skinbooster.jpeg`)
```text
Warm editorial photo of a radiant water droplet on a soft porcelain petal, symbolizing deep hydration and skin luminosity, elegant and discreet.
Lighting: Soft diffused light. Color Palette: Matte Gold (#A8823D), Warm Porcelain (#FAF4F0). Composition: Centered macro shot. Suffixes: high-fidelity macro photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### 10. Lipólisis / Criolipólisis Localizada (`public/images/services/lipolisis-criolipolisis.jpeg`)
```text
Warm editorial photo of a cool, soft-toned fabric drape with subtle frost-like texture, symbolizing a body-contouring treatment, fully abstract, no body shown.
Lighting: Cool-warm balanced studio light. Color Palette: Deep Bottle Green (#1F3B32), Warm Porcelain (#FAF4F0). Composition: Centered abstract texture. Suffixes: high-fidelity editorial photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, text, watermark.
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
