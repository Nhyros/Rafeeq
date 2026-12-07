'use client';
import childSchema from '@/lib/childSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import {  useForm } from 'react-hook-form';
import type { Child } from '@/lib/childSchema';
import {  type z } from 'zod';
import { useLocalStorage } from "@uidotdev/usehooks";
import { useRouter } from "next/navigation";
import { useState } from 'react';
import type { FieldPath } from "react-hook-form";


export default function AddChildPage() {
  const addChildSchema = [
    { registerName: "name", type:'string', placeHoldeer: 'اسم الطفل' , },
    { registerName: "age", type:'number', placeHoldeer: "عمر الطفل" },
    { registerName: "gender", placeHoldeer: "اختر جنس الطفل" , type:'select', options:["ولد", "بنت", "آخر"] },
    { registerName: "height", type:'number', placeHoldeer: "طول الطفل (سم)" },
    { registerName: "weight", type:'number', placeHoldeer: "وزن الطفل (كم)" },
    { registerName: "emojies",placeHoldeer: "اختر شكل", type:'select', options:['🐘','🐼','🐢','🦊','🐰','🐻'] },
] as const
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
        {addChildSchema.map((item) => {
          const name = item.registerName as FieldPath<z.input<typeof childSchema>>;
          const error = errors[name]?.message;
                return (
                  <div  className='w-full flex justify-center flex-col items-center' key={item.registerName}>
                    {item.type === "select" ? (
                      <select
                          className="w-full bg-white p-2 border rounded-lg"
                          defaultValue=""
                          {...register(name)}
                        >
                          <option value="" disabled>
                            {item.placeHoldeer}
                          </option>
                          {item.options.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          className="p-2 border rounded-lg"
                          type={item.type === 'number' ? "number" : "text"}
                          placeholder={item.placeHoldeer}
                          {...register(
                            name,
                            item.type === "number" ? { valueAsNumber: true } : undefined
                          )}
                        />
                      )}
                      {error && <div className="text-red-400">{error}</div>}
                    </div>
                  );
                })}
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
