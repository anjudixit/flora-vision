from tensorflow.keras.preprocessing import image
import numpy as np
from PIL import Image


def preprocess_image(file, image_size):
    img = Image.open(file).convert("RGB")

    if isinstance(image_size, tuple):
        img = img.resize(image_size)
    else:
        img = img.resize((image_size, image_size))

    img_array = image.img_to_array(img)

    # No normalization
    img_array = np.expand_dims(
        img_array,
        axis=0
    )

    return img_array