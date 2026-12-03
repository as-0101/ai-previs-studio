# Three.js + Seedance 2.5 — рабочая методичка
Версия 0.2 — 2026-12-01. Раздел 9 содержит результаты ранее проверенных облачных испытаний; остальные примеры остаются кандидатами.

## Цель и порядок применения
Перед созданием сцены прочитать эту методичку и журнал испытаний. Выбрать минимальную геометрию, операторский прием, временные кривые и соответствующий промпт. Рендерить, визуально проверять, исправлять. При обнаружении пробела исследовать источники и дополнять методичку. Не повторять поиск уже подтвержденного приема без причины.

## 1. Пространственная постановка
Использовать метры, секунды, Y вверх. BoxGeometry, SphereGeometry, CylinderGeometry, CapsuleGeometry; Group для составных объектов. Различать персонажей цветом и силуэтом. Сначала маркеры, затем суставы и лицо только при необходимости. Для суставов локальные pivot-группы и независимые вращения; не навязывать Seedance механическую походку. Чистый экспорт без сетки и подписей; диагностический экспорт отдельно.

## 2. Временная шкала
renderAt(t) должен быть детерминированным и не зависеть от предыдущего кадра. t=i/fps. Независимые каналы: позиции объектов, ориентации, положение камеры, aim, FOV, focus distance. Для отрезков использовать линейную интерполяцию либо smoothstep u*u*(3-2*u); не применять easing автоматически, если нужна постоянная скорость. Для кривой CatmullRomCurve3 использовать getPointAt для приблизительно равномерной скорости по длине дуги; скорость задавать интегралом профиля v(t), а не произвольным параметром кривой. Проверять конечные точки, непрерывность скорости, отсутствие пересечений.

## 3. Камера
Orbit: position = target + (r*cos(theta), h, r*sin(theta)); theta, r, h независимы. Dolly изменяет позицию и параллакс; zoom меняет FOV/фокусное расстояние, не позицию. После изменения FOV вызвать updateProjectionMatrix(). Tracking: target(t) движется независимо от камеры. lookAt задает направление, не резкость. Roll задавать отдельно после ориентации. Для сложного движения использовать quaternion и slerp, проверять горизонт.
Первый комбинированный тест: 5 секунд, облёт 120 градусов, радиус 8→2 м, высота 3→1 м, плавное ускорение/торможение. Измерять реальную скорость конечными разностями позиции, а не считать угловую скорость линейной.

## 4. Оптика
DOF: EffectComposer + RenderPass + BokehPass (проверить API установленной версии Three.js); анимировать focus, aperture, maxblur. Rack focus: два объекта на разных глубинах, фиксированная камера, перевод резкости A→B. Проверить единицы глубины и параметры визуально. Сравнить чистый референс и референс с DOF. Motion blur — отдельный эксперимент, не считать встроенным свойством камеры.

## 5. Seedance 2.5: шаблон промпта
Назначить роль каждого референса: camera choreography, framing, spatial blocking, motion timing; внешность задавать отдельным референсом, если интерфейс поддерживает. Описать видимый результат, а не только жаргон. Указать начальную/конечную композицию и интервалы. Пример:
Use the reference video for camera trajectory, framing and motion timing. Single continuous take. 0–1s: slow clockwise orbit. 1–3s: accelerate while dollying closer. 3–5s: decelerate into a close-up; smoothly shift focus from the foreground object to the character's eyes. Replace placeholder geometry with realistic subjects; generate natural body mechanics independently.
Это кандидат на тест, не гарантия точного исполнения.

## 6. Матрица испытаний
T01: куб, 12 кадров — сквозная доставка и визуальная проверка.
T02: комбинированный orbit/dolly, измерение скорости.
T03: rack focus двух объектов.
T04: движущийся объект и tracking.
T05: одинаковая постановка с маркерами и суставными манекенами.
S01: prompt-only vs чистый превиз+prompt vs DOF-превиз+prompt; одинаковые доступные настройки. Оценить композицию, траекторию, темп, фокус, естественность, утечку примитивов. Платные генерации только с разрешения.

## 7. Источники для последующей проверки
https://threejs.org/docs/
https://threejs.org/examples/#webgl_postprocessing_dof
https://github.com/vibebrick/awesome-blender-seedance-workflow-usecases
https://www.reddit.com/r/comfyui/comments/1uez0nb/your_blender_blockout_for_ai_video_can_be/
https://www.reddit.com/r/seedance/comments/1xbxl6w/the_moderator_seedance_25_video_to_video_driven/
Последние три — ранее выявленные кандидаты, требуют повторной проверки содержания и надежности. Для каждого нового приема фиксировать URL, дату, версию, минимальный код, артефакт, промпт, ограничения и статус: гипотеза / документировано / локально проверено / сквозное испытание / проверено в Seedance.

## 8. Режиссерский контроль
При каждом просмотре оценивать читаемость действия, направление взгляда, экранную географию, темп, параллакс, композицию и мотивированность движения камеры. Предлагать альтернативный операторский прием, не меняя сюжет владельца. Не выдавать наличие кода или зеленый CI за визуальное подтверждение.

## 9. Практически подтвержденные приемы (2026-12-01)
Перенос результатов из START_HERE.md, не новое визуальное испытание.

### T01 — проверка облачного контура
[Артефакт](https://github.com/as-0101/ai-previs-studio/actions/runs/46322956238/artifacts/15334403801): 12 PNG просмотрены ранее; последовательность граней куба подтверждает изменение ракурса. Не доказывает плавность. Диагностическую сетку исключать из чистого экспорта.

### T02 — композиция при сближении
[Артефакт](https://github.com/as-0101/ai-previs-studio/actions/runs/46334739630/artifacts/15338784136): H264, 960×540, 24 fps, 120 кадров, 5 секунд. На ранее просмотренных кадрах фоновый маркер обрезается сверху. Прием не принят по композиции. Контролировать проекции углов bounding box обоих объектов на каждом кадре, предусматривать запас 5% по краям; отдельно оценивать окклюзию и выразительность. Это предложенный критерий, не подтвержденное исправление.

### T03 — перевод резкости
[Артефакт](https://github.com/as-0101/ai-previs-studio/actions/runs/46552061586/artifacts/15440349541), commit 3602dfbdba500fc39d6b27159e4cdb0301f9a86d. Ранее просмотрены кадры 0,60,119 чистого и DOF вариантов. Ближний красный объект резок сначала, дальний синий в конце, оба размыты в середине. Laplacian variance ближний/дальний: 1048/43 → 40/43 → 40/980; чистый контроль 1300/1500. Подтверждены три состояния, не вся кривая и не исполнение Seedance.
Кандидат для повторного использования: focus = lerp(nearDepth, farDepth, smoothstep(1,4,t)); глубины измерять вдоль оптической оси, не евклидовым расстоянием до смещенного объекта. Фиксировать камеру и FOV. Проверять все кадры, удержание резкости на концах и отсутствие скачков. Не путать lookAt с focus.
Промпт-кандидат: Single continuous locked-off shot. 0–1s: foreground red subject sharp, distant blue subject soft. 1–4s: smoothly transfer optical focus from foreground to background without moving the camera or changing framing. 4–5s: distant subject sharp, foreground soft. No cuts or zoom. Use the reference solely for spatial layout and focus timing.
Сравнение A/B/C: одинаковый текст и доступные настройки, A без видео, B чистый T03, C T03 с DOF. Оценить начальную/конечную резкость, момент перехода, стабильность композиции, отсутствие склеек. Генерации не запускать без разрешения.


## T02 framing correction — verified 2026-12-02
Commit aa0d02c5eb94b7b58176ef9e1bd2cf219c4ae487; run 46624923358; artifact 15473363877. Actual ZIP downloaded; PNG frames 0,24,48,72,96,119 inspected. FFprobe: 960x540, 24 fps, 120 frames, 5 s. All 120 frames have maximum absolute projected bounding-box NDC coordinate 0.518446 (<0.9 acceptance threshold). Framing PASS; projected rectangles overlap in 49 frames, partial marker occlusion visible, so independent subject visibility is NOT accepted. FOV 48 degrees, radius 6→4.2, elevation 2.6→1.4, weighted aim cube→marker 0.22, smoothstep. For two subjects requiring visibility, add screen-space separation constraint or change blocking, not merely zoom out. Continuous playback and Seedance transfer unverified. Prompt: 'A continuous smooth orbit, gradually moving closer and lower, keeping both subjects inside the frame; the foreground subject moves independently.'


## T03 full-frame sharpness audit — 2026-12-02
Run 46624923358, artifact 15473363877. Both MP4 verified 960x540, 24fps, 120 frames, 5s. Measured grayscale Laplacian variance on every PNG in fixed ROIs y190:350, x220:370 and x600:750. Clean constant 1301.77/1502.44. DOF frame 0 and 24: 1043.16/50.91; 36: 65.98/50.91; 48–72 sampled: 43.50/50.91; 84: 43.50/76.97; 96 and 119: 43.50/998.11. Viewed contact sheet frames 0,48,119 for both variants. Transfer and stable holds PASS, but extended both-soft interval is a creative limitation, not a smooth perceptual handoff. For action use shorter transfer or smaller aperture/less blur; validate separately. No continuous playback or Seedance acceptance. Prompt: 'Hold sharp focus on the near subject for the first second, smoothly rack focus to the far subject over the next three seconds, then hold the far subject sharp until the end; fixed camera and unchanged framing.'


## T04 matched dolly / zoom — 2026-12-02
PASS sampled visual comparison and foreground matching. Commit 05c7e8696bd6dc8d32bba397574862f1dc9aef34, run 46901940986, artifact 15615029377. Downloaded ZIP; viewed actual PNGs 0,60,119 for both variants. Both MP4 ffprobe 960x540, 24fps, 120 frames, 5s. Pixel mask foreground red R>1.25G and R>1.3B: height 92→122→184 px in both variants at sampled frames; max difference across 120 matched pairs 1px. Blue mask B>1.5R, B-G>25, G-R>25, B>100: heights dolly 51→62→74, zoom 51→68→104; center x dolly 573→590.5→615, zoom 573→605→668. End background/foreground masked height ratios .402 vs .565. Threshold masks are approximate silhouettes, not exact geometry. Dolly moves 8→4m at fixed vertical FOV 48°; zoom stays at 8m and uses fov=2*atan(tan(f0/2)*angularSize(8)/angularSize(d)), angularSize(d)=r/sqrt(d*d-r*r), r=.6m; updateProjectionMatrix. The scene is sparse but clearly demonstrates different relative scale and displacement; no continuous playback or Seedance acceptance. Dolly prompt: 'Single continuous five-second shot, physically move the camera forward toward the foreground subject at fixed lens angle, smoothly doubling its apparent height; the distant subject grows less and shifts relative to the foreground.' Zoom prompt: 'Single continuous five-second shot from a fixed camera position, smoothly narrow the lens field of view until the foreground subject doubles in height; preserve viewpoint and enlarge the background proportionally.' Source candidate Three.js PerspectiveCamera docs not independently retrieved; implementation and rendered evidence are primary here.
