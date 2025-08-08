import './styles.css'

import Header from './components/Header'
import ActivityCard from './components/ActivityCard'
import placeHolderData from './data/placeHolderData'
import { useState, useEffect } from 'react'

export default function App() {
  /* Challenge

    Kullanıcının etkinlikleri Bored API için key olarak kaydedildi. Göreviniz, etkinlik verilerini almak için key'leri aşağıdaki gibi kullanmaktır: 
    
        1. Sayfa yüklendiğinde, aşağıdaki savedActivityKeys array'inde bulunan 20 key'in her biri için Bored API'den aktivite verileri alınmalıdır. Bu veri getirme işlemlerinin nasıl yapılacağını öğrenmek için API_Documentation.md dosyasını okuyun. 
        
        2. Veriler, activities state array'e 20 JavaScript nesnesi (her key/response/activity için bir tane) olarak kaydedilmelidir.  
           
        3. Şu anda activitiesData state olarak ayarlanmış olan placeHolderData'dan kurtulun. Bu veri sadece size gerçek verinin içeriği, biçimi ve faydası hakkında bir fikir vermek içindir. Sonunda, üzerinde API'den gerçek veriler bulunan 20 etkinlik kartı elde etmelisiniz. 
        
    Not: Tek yapmanız gereken activitiesData state'ini yukarıda açıklanan şekilde ayarlamaktır. Bunu doğru bir şekilde yaparsanız, aşağıdaki 33. satırda yer alan activityCardElements değişkeni etkinlik kartlarını sizin için oluşturacaktır. 
*/

  //
  //https://bored-api.appbrewery.com/random

  const savedActivityKeys = [8264223, 3943506]

  const [activitiesData, setActivitiesData] = useState([
    // {
    //   activity: 'Learn Express.js',
    //   availability: 0.25,
    //   type: 'education',
    //   participants: 1,
    //   price: 0.1,
    //   accessibility: 'Few to no challenges',
    //   duration: 'hours',
    //   kidFriendly: true,
    //   link: 'https://expressjs.com/',
    //   key: '3943506',
    // },
  ])
  // placeHolderData, data klasöründeki placeHolderData.js dosyasından içe aktarılmıştır.

  //stackoverflow.com/questions/58403651/react-component-has-been-blocked-by-cors-policy-no-access-control-allow-origin
  https: useEffect(() => {
    async function fetchActivities(url) {
      return await fetch(url, {
        headers: { Accept: 'application/json' },
        mode: 'no-cors',
      }).then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`)
        } else {
          return res.json()
        }
      })
    }

    async function getData() {
      const urls = savedActivityKeys.map(
        (key) => `https://bored-api.appbrewery.com/activity/${key}`
      )
      return await Promise.all(urls.map((url) => fetchActivities(url)))
    }

    setActivitiesData(getData())
  }, [])

  console.log(activitiesData)

  // const activityCardElements = activitiesData.map((activityData, index) => {
  //   const { key, ...otherProps } = activityData
  //   return <ActivityCard key={key} number={index + 1} {...otherProps} />
  // })
  // {
  //   activityCardElements
  // }

  return (
    <div className="wrapper">
      <Header />
      <div className="container"></div>
    </div>
  )
}
