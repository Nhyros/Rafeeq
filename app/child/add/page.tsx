'use client';
import childSchema from '@/lib/childSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import {  useForm } from 'react-hook-form';
import type { Child } from '@/lib/childSchema';
import {  type z } from 'zod';
import { useRouter } from "next/navigation";
import { useState } from 'react';
import type { FieldPath } from "react-hook-form";


export default function AddChildPage() {
  const addChildSchema = [
    { registerName: "name", type:'string', placeHoldeer: 'اسم الطفل' , },
    { registerName: "dateOfBirth", type:'date', placeHoldeer: "تاريخ ميلاد الطفل" },
    { registerName: "gender", placeHoldeer: "اختر جنس الطفل" , type:'select', options:["ولد", "بنت", "آخر"] },
    { registerName: "height", type:'number', placeHoldeer: "طول الطفل (سم)" },
    { registerName: "weight", type:'number', placeHoldeer: "وزن الطفل (كم)" },
    { registerName: "emojies",placeHoldeer: "اختر شكل", type:'select', options:['🐘','🐼','🐢','🦊','🐰','🐻'] },
] as const
  const router = useRouter();
  const [storageError,setStorageError] = useState<null|string>(null)
  const 
  {
    register,
    watch,
    formState:{errors},
    handleSubmit,
    reset

  } = useForm<z.input<typeof childSchema>, unknown, Child>(
    {
      resolver: zodResolver(childSchema)
    }
  )
  const dateOfBirth = watch("dateOfBirth");

  function onSubmit(data: Child) {
    try {
      const id = crypto.randomUUID()
      const savedChildren = window.localStorage.getItem("child");
      const existing = savedChildren
        ? JSON.parse(savedChildren) as Child | (Child | null)[] | null
        : null;
      const children = existing
        ? Array.isArray(existing)
          ? existing.filter((child): child is Child => child !== null)
          : [existing]
        : [];
      window.localStorage.setItem(
        "child",
        JSON.stringify([...children, { ...data, id }])
      );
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
                    {item.type === "date" ? (
                      <label className="group relative w-full" htmlFor={name}>
                        {!dateOfBirth && (
                          <span className="pointer-events-none absolute right-10 top-1/2 -translate-y-1/2 text-palette-muted group-focus-within:hidden">
                            {item.placeHoldeer}
                          </span>
                        )}
                        <input
                          id={name}
                          className={`w-full rounded-lg border border-palette-border bg-white p-2 ${
                            dateOfBirth
                              ? "text-palette-ink"
                              : "text-transparent focus:text-palette-ink"
                          }`}
                          type="date"
                          {...register(name)}
                        />
                      </label>
                    ) : item.type === "select" ? (
                      <select
                          id={name}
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
                          id={name}
                          className="w-full border rounded-lg p-2"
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
