import React from 'react'
import { useParams } from 'react-router';

export default function CourseDetails() {
    const params = useParams();
  return (
    <div>
      <h1>{params.courseId} Course Details</h1>
    </div>
  );
}
