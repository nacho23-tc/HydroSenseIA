# Model Card: HydroSense IA Plant Health Classifier

## Model Name

HydroSense IA Plant Health Classifier

## Intended Use

Educational hydroponic plant-health analysis from images. The model supports the mobile app by classifying a plant image into a high-level health category and generating recommendations.

## Classes

1. Healthy
2. Water stress detected
3. Needs attention

## Architecture

Transfer learning using MobileNetV2 pretrained on ImageNet.

The training script:

- resizes images to 224x224
- normalizes pixel values
- uses data augmentation
- freezes MobileNetV2 base layers initially
- trains a small classification head

## Dataset

Recommended:

- PlantVillage via TensorFlow Datasets for healthy/disease examples
- locally captured hydroponic images for water-stress examples

## Input

RGB image of a plant or leaf.

## Output

JSON-like prediction:

```json
{
  "diagnosis": "Needs attention",
  "confidence": 0.84,
  "recommendation": "Check pH, EC and repeat scan after correction."
}
```

## Limitations

- PlantVillage images are taken in controlled environments.
- Hydroponic water stress needs local data collection.
- Predictions should be treated as decision support, not expert diagnosis.
- Lighting, blur, occlusion and camera quality affect performance.

## Future Improvements

- collect HydroSense-specific dataset
- add segmentation or leaf-region detection
- train crop-specific models
- connect model to FastAPI backend
- evaluate precision, recall and confusion matrix on real images
