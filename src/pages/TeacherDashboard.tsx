import { useState, useEffect } from "react";
import axiosInstance from "../api/axiosInstance";
import { Lesson } from "../types";

// Inside TeacherDashboard.tsx
const [lessons, setLessons] = useState<Lesson[]>([]);

useEffect(() => {
  axiosInstance.get('/lessons/my-schedule')
    .then(res => setLessons(res.data))
    .catch(err => console.error("Fetch failed", err));
}, []);
