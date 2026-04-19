# Dataset Notes

## Source

The recommended starter dataset is PlantVillage, available through TensorFlow Datasets as `plant_village`.

PlantVillage contains more than 54,000 leaf images labeled by crop and disease category. It is commonly used for plant disease detection research and educational prototypes.

## Why PlantVillage?

HydroSense IA needs a plant-health classifier. PlantVillage provides:

- healthy leaf images
- diseased leaf images
- multiple crop categories, including tomato and corn
- public research references
- TensorFlow Datasets integration

## Class Mapping

HydroSense IA uses simplified app-level classes:

| App Class | Dataset Source |
|---|---|
| Healthy | PlantVillage labels containing `healthy` |
| Needs attention | PlantVillage disease labels |
| Water stress detected | Local hydroponic images or future collected dataset |

## Water Stress Limitation

PlantVillage is mostly a disease dataset. It does not provide a clean hydroponic water-stress label. For a stronger model, collect original images from the hydroponic system:

```text
dataset/water_stress/
```

Recommended examples:

- wilted leaves
- drooping leaves
- dull leaf color
- plants before/after missed irrigation

## Ethical Note

The current model is a prototype and should be used for educational decision support, not as a definitive agronomic diagnosis.
