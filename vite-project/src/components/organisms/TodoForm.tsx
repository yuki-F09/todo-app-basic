
//import { Input } from "../ui/input"

import { updateDoc,  addDoc,collection,serverTimestamp, doc } from 'firebase/firestore';
import { db } from '@/firebase';
import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button"
import { useForm } from "react-hook-form"
import { useEffect } from 'react';

import type { TodoFormParameters, TodoFormData } from '@/types/type';


export const TodoForm =(prop:TodoFormParameters)=>{
  const navigate = useNavigate()
  const onClickBack = () => navigate(-1);
  // console.log("再レンダリング todoForm")

  const { register, handleSubmit, reset,formState: { errors } } = useForm<TodoFormData>();

  useEffect(() => {
    if (prop) {
      reset({
        title: prop.title,
        body: prop.body,
      });
    }
}, [prop]);
  // TodoFormDataだとエラー出る　たぶんオブジェクトの中身かどうかとかだと思うけど
  const onSubmit = async (data:TodoFormData) => {
      try {
        alert("成功しました")
        await addDoc(collection(db, "todos"), {
          ...data,
          status: false,
          createdAt: serverTimestamp(),
        })
      } 
      catch (e) {
        console.error("データの保存中にエラーが発生しました: ", e);
      }};

  const onEditSubmit = async (data:TodoFormData)=>{
    if (!prop.id) return;
    try{
      alert("成功しました")
      // updateDocは更新する部分のみを第2引数に記載
      await updateDoc(doc(db, "todos", prop.id),{
      ...data,
      updatedAt: serverTimestamp()
      })
    }
    catch (e) {
        console.error("データの保存中にエラーが発生しました: ", e);
      }
  }

  return (
    <div className="form-area m-10">
      <label htmlFor="name" className="mb-10">タイトル</label>
      
      <br/>
        <input
          type="text"
          id="title"
          {...register("title",{required: 'タイトルは必ず入力してください'})} 
          placeholder="タイトルを入力してください"
          className="border-2 rounded h-10 my-3 w-full"
        />
        <p className="text-red-500">
          {errors.title && <span>{errors.title.message}</span>}</p>
        <br/>

      <label htmlFor="name" className="">詳細</label>
      <br/>
      <textarea
        id="body"
        {...register("body")}
        placeholder="詳細を入力してください"
        className="border-2 rounded h-32 my-3 w-full p-2 resize-none" 
      ></textarea>

        <br/>
      {prop.id?
        <Button onClick={handleSubmit(onEditSubmit)} type="submit" className="rounded bg-green-400 hover:bg-green-500" >編集</Button>
        :<Button onClick={handleSubmit(onSubmit)} type="submit" className="rounded bg-yellow-400 hover:bg-yellow-500" >作成</Button>
      }
      

      <Button onClick={onClickBack} className="ml-5 bg-blue-400 hover:bg-blue-600">Todo一覧に戻る</Button>
    </div>
  )
}

