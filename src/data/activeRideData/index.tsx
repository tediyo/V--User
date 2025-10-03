import Images from "../../utils/images";
export const ActiveRideData=[

    {
        tripId: "1000012",
        driverInfo:{
            driverName: "Charlie Higgens",
            driverRating: "3.2",
            driverPhoto: Images.profileUser,
            totalRatings:"234"
        },
        vehicleInfo:{
            plateNumber: "C23568",
            model: "Suzuki Swift",
            carColor:"Red",
        },
        tripInfo:{
            status:"Active",
            pickUpLocation:{
                latitude: 8.6123,
                longitude: 40.1009,

            },
            addStop1:{},//optional location details like pickUpLocation
            addStop2:{},//optional location details like pickUpLocation
            addStop3:{},//optional location details like pickUpLocation
            dropOffLocation:{
                latitude: 8.6338,
                longitude: 40.1341,
            },
            pickUpLocationName:"Ayat Square", // needs react-native-geocoding
            dropOffLocationName:"Meskel Square", // needs react-native-geocoding
            pickUpTime: (`${new Date().toDateString()}`),
            tripCompletedTime: (`${new Date().toTimeString()}`)

        },
        billInfo:{
            rideFare: "378",
            couponSaving:'23',
            totalAccessFee: '10'   
        },

    }




]