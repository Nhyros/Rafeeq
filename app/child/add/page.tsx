'use client';
import childSchema from '@/lib/childSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import {  useForm } from 'react-hook-form';
import type { Child } from '@/lib/childSchema';
import type { z } from 'zod';
import { useLocalStorage } from "@uidotdev/usehooks";
import { useRouter } from "next/navigation";
import { useState } from 'react';

export default function AddChildPage() {

  const [, setChild] = useLocalStorage<Child | null>("child", null);
  const router = useRouter();
  const [storageError,setStorageError] = useState<null|string>(null)
  const 
  {
    register,
    formState:{errors},
    handleSubmit,
    reset

  } = useForm<z.input<typeof childSchema>, unknown, Child>(
    {
      resolver: zodResolver(childSchema)
    }
  )

  function onSubmit(data: Child) {
    try {
      setChild(data);
      setStorageError(null);
      reset();
      router.push("/child");
    } catch {
      setStorageError("فشل حفظ البيانات، يرجى المحاولة لاحقًا");
    }
  }

  return( 

    <div className=" flex p-5 justify-center items-center bg-palette-warmWhite">
      <form className='flex flex-col gap-2 justify-center items-center' noValidate onSubmit={handleSubmit(onSubmit)}>
        <input 
        className='p-2 border rounded-lg'
        placeholder='اسم الطفل'
        {...register('name')}
        />
        {errors.name && <div className='text-red-400'>{errors.name.message}</div>}
        <input
          className=' w-full bg-white p-2 border rounded-lg' 
          type="number"
          placeholder="عمر الطفل"
          {...register('age', { valueAsNumber: true })}
        />
        {errors.age && <div className='text-red-400'>{errors.age.message}</div>}
        <select 
        className=' w-full bg-white p-2 border rounded-lg' 
        defaultValue="" {...register('gender')}>
          <option value="" disabled>اختر جنس الطفل</option>
          <option value="ولد">ولد</option>
          <option value="بنت">بنت</option>
          <option value="آخر">آخر</option>
        </select>
        {errors.gender && <div className='text-red-400'>{errors.gender.message}</div>}
        <input
          className=' w-full bg-white p-2 border rounded-lg' 
          type="number"
          placeholder="طول الطفل"
          {...register('height', { valueAsNumber: true })}
        />
        {errors.height && <div className='text-red-400'>{errors.height.message}</div>}
        <input
          className=' w-full bg-white p-2 border rounded-lg' 
          type="number"
          placeholder="وزن الطفل"
          {...register('weight', { valueAsNumber: true })}
        />
        {errors.weight && <div className='text-red-400'>{errors.weight.message}</div>}
        <button
        type='submit' 
        className='button !w-full'>
          أضف طفلك
        </button>
        {storageError && <div className='text-red-400'>{storageError}</div>}
      </form>
    </div>

  );
}
