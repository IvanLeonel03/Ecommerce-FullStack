import React, { useEffect, useState } from "react";
import { onAuthStateChanged, updateProfile } from "firebase/auth";
import { auth, db, storage } from "../firebase";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export default function Dashboard() {
  const [userData, setUserData] = useState(null);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        console.log("No hay usuario logueado");
        setLoading(false);
        return;
      }

      console.log("Usuario detectado:", user.uid);

      const refUser = doc(db, "users", user.uid);

      try {
        const snap = await getDoc(refUser);

        if (snap.exists()) {
          console.log("Datos del usuario:", snap.data());
          setUserData(snap.data());
        } else {
          console.log("Documento no existe, creando...");
          const newUser = {
            uid: user.uid,
            email: user.email,
            nombre: "",
            apellido: "",
            telefono: "",
            direccion: "",
            photoURL: user.photoURL || null,
            role: "user",
          };
          await setDoc(refUser, newUser);
          setUserData(newUser);
          console.log("Documento creado");
        }
      } catch (err) {
        console.log("Error obteniendo documento:", err);
      } finally {
        setLoading(false);
      }
    });

    return () => unsub();
  }, []);

  const handleChange = (e) => setUserData({ ...userData, [e.target.name]: e.target.value });

  const handleSave = async () => {
    try {
      const refUser = doc(db, "users", userData.uid);
      await updateDoc(refUser, {
        nombre: userData.nombre,
        apellido: userData.apellido,
        telefono: userData.telefono,
        direccion: userData.direccion,
      });
      alert("Datos actualizados ✔️");
    } catch (err) {
      console.log("Error al guardar:", err);
      alert("Error al actualizar datos");
    }
  };

  const uploadPhoto = async () => {
    if (!file) return;
    try {
      const storageRef = ref(storage, `profiles/${userData.uid}.jpg`);
      await uploadBytes(storageRef, file);
      const url = await getDownloadURL(storageRef);

      const refUser = doc(db, "users", userData.uid);
      await updateDoc(refUser, { photoURL: url });
      await updateProfile(auth.currentUser, { photoURL: url });

      setUserData({ ...userData, photoURL: url });
    } catch (err) {
      console.log("Error al subir foto:", err);
      alert("Error al subir la foto");
    }
  };

  if (loading) return <p className="text-center mt-6">Cargando...</p>;
  if (!userData) return <p className="text-center mt-6 text-red-600">No se pudo cargar la información del usuario</p>;

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-2">Dashboard</h2>

      <img
        src={userData.photoURL || "https://via.placeholder.com/150"}
        alt="perfil"
        className="w-24 h-24 rounded-full mb-4"
      />

      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={uploadPhoto} className="border px-2 py-1 mt-2 rounded hover:bg-gray-200">
        Subir nueva foto
      </button>

      <div className="mt-4 flex flex-col gap-2">
        <input name="nombre" value={userData.nombre || ""} onChange={handleChange} className="border px-2 py-1 rounded" placeholder="Nombre" />
        <input name="apellido" value={userData.apellido || ""} onChange={handleChange} className="border px-2 py-1 rounded" placeholder="Apellido" />
        <input name="telefono" value={userData.telefono || ""} onChange={handleChange} className="border px-2 py-1 rounded" placeholder="Teléfono" />
        <input name="direccion" value={userData.direccion || ""} onChange={handleChange} className="border px-2 py-1 rounded" placeholder="Dirección" />
      </div>

      <button onClick={handleSave} className="bg-black text-white px-3 py-1 mt-4 rounded hover:bg-gray-800">
        Guardar cambios
      </button>

      <p className="mt-4">
        <b>Rol:</b> {userData.role}
      </p>
    </div>
  );
}
