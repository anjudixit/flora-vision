import h5py

path = "model/plant_disease_model.h5"

try:
    with h5py.File(path, "r") as file:
        print("Valid HDF5 file ✅")
        print("Root keys:")
        print(list(file.keys()))

except Exception as e:
    print("Error ❌")
    print(e)