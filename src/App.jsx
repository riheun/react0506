import { useState } from "react";
import BucketList from './components/BucketList';
import './App.css';

function App(){
  const [country, setCountry] = useState("");
  const [region, setRegion] = useState("");
  const [activity, setActivity] = useState("");
  const [bucketList, setBucketList] = useState([
    {
      id:1,
      country: "일본",
      region: "후쿠오카",
      activity: "포켓몬센터 가서 피카츄 굿즈 구경하기",
      isDone: false
    },
    {
      id:2,
      country: "한국",
      region: "제주도",
      activity: "애월 해안도로 드라이브하고 전복죽 먹기",
      isDone: true
    },
    {
      id:3,
      country: "미국",
      region: "샌프란시스코",
      activity: "이정후 야구 직관하기",
      isDone: false
    },
  ]);

  const addBucket = () => {
    if(country==="" || region === "" || activity === "") return;

    const newBucket = {
      id:Date.now(),
      country: country,
      region: region,
      activity: activity,
      isDone: false
    };

    setBucketList([...bucketList, newBucket]);
    setActivity("");
    setCountry("");
    setRegion("");
  };

  const deleteBucket = (targetId) => {
    const newBucketList = bucketList.filter((bucket) => bucket.id !== targetId);
    setBucketList(newBucketList);
  };

  const toggleComplete = (targetId) => {
    const newBucketList = bucketList.map((bucket) => {
      if (bucket.id === targetId) {
        return {...bucket, isDone: !bucket.isDone};
      }
      else {
        return bucket;
      }
    });
    setBucketList(newBucketList);
  }

  return (
    <div className="app-wrap">
      <h2>✏ 나의 버킷 리스트</h2>
      <div className="input-box">
        <input type="text" placeholder="나라 (예:일본)" value={country} onChange={(e) => setCountry(e.target.value)}/>
        <input type="text" placeholder="지역 (예:후쿠오카)" value={region} onChange={(e) => setRegion(e.target.value)}/>
        <input type="text" placeholder="가장 하고 싶은 일은?" value={activity} onChange={(e) => setActivity(e.target.value)}/>
        <button onClick={addBucket}>담기 🎒</button>
      </div>
      <div className="todo-board">
        {bucketList.map((bucket) => (
          <BucketList key={bucket.id} data={bucket} onDelete={deleteBucket} onToggle={toggleComplete} />
        ))}
      </div>
    </div>
  );
}

export default App;