import Images from "../../utils/images";



export const CanceledRideData = [

    {
        tripId: "1000009",
        driverInfo:{
            driverName: "Marley Higgens",
            driverRating: "4.8",
            driverPhoto: Images.profileUser,
            totalRatings:"145"
        },
        vehicleInfo:{
            plateNumber: "C63528",
            model: "Ford f15",
            carColor:"Red",
        },
        tripInfo:{
            status:"Canceled",
            pickUpLocation:{
                latitude: 8.9778,
                longitude: 38.7993,
            },
            addStop1:{},//optional location details like pickUpLocation
            addStop2:{},//optional location details like pickUpLocation
            addStop3:{},//optional location details like pickUpLocation
            dropOffLocation:{
                latitude: 8.5108,
                longitude: 38.7991,

            },
            pickUpLocationName:"Bole International Airport", // needs react-native-geocoding
            dropOffLocationName:"Meskel Squre", // needs react-native-geocoding
            pickUpTime: (`${new Date().toDateString()}`),
            tripCompletedTime: (`${new Date().toTimeString()}`)

        },
        billInfo:{
            rideFare: "480",
            couponSaving:'23',
            totalAccessFee: '10'   
        },
        cancelReason:"Changed my mind"
    },

    {
        tripId: "1000010",
        driverInfo:{
            driverName: "Ziggy Higgens",
            driverRating: "3.8",
            driverPhoto: Images.profileUser,
            totalRatings:"445"
        },
        vehicleInfo:{
            plateNumber: "B53528",
            model: "Toyota Platz",
            carColor:"Green",
        },
        tripInfo:{
            status:"Canceled",
            pickUpLocation:{
                latitude: 8.9778,
                longitude: 38.7993,
            },
            addStop1:{},//optional location details like pickUpLocation
            addStop2:{},//optional location details like pickUpLocation
            addStop3:{},//optional location details like pickUpLocation
            dropOffLocation:{
                latitude: 8.5108,
                longitude: 38.7991,

            },
            pickUpLocationName:"Bole International Airport", // needs react-native-geocoding
            dropOffLocationName:"Meskel Squre", // needs react-native-geocoding
            pickUpTime: (`${new Date().toDateString()}`),
            tripCompletedTime: (`${new Date().toTimeString()}`)

        },
        billInfo:{
            rideFare: "680",
            couponSaving:'23',
            totalAccessFee: '10'   
        },
        cancelReason:"Changed my mind"
    },
    
    {
        tripId: "1000011",
        driverInfo:{
            driverName: "Rita Higgens",
            driverRating: "4.2",
            driverPhoto: Images.profileUser,
            totalRatings:"645"
        },
        vehicleInfo:{
            plateNumber: "A93528",
            model: "Suzuki Swift",
            carColor:"Yellow",
        },
        tripInfo:{
            status:"Canceled",
            pickUpLocation:{
                latitude: 8.9778,
                longitude: 38.7993,
   
            },
            addStop1:{},//optional location details like pickUpLocation
            addStop2:{},//optional location details like pickUpLocation
            addStop3:{},//optional location details like pickUpLocation
            dropOffLocation:{
                latitude: 8.5108,
                longitude: 38.7991,
            },
            pickUpLocationName:"Bole International Airport", // needs react-native-geocoding
            dropOffLocationName:"Meskel Squre", // needs react-native-geocoding
            pickUpTime: (`${new Date().toDateString()}`),
            tripCompletedTime: (`${new Date().toTimeString()}`)

        },
        billInfo:{
            rideFare: "340",
            couponSaving:'13',
            totalAccessFee: '10'   
        },
        cancelReason:"Changed my mind"
    },


    {
        tripId: "1000011",
        // driverInfo:{
        //     driverName: "Rita Higgens",
        //     driverRating: "4.2",
        //     driverPhoto: Images.profileUser,
        //     totalRatings:"645"
        // },
        // vehicleInfo:{
        //     plateNumber: "A93528",
        //     model: "Suzuki Swift",
        //     carColor:"Yellow",
        // },
        tripInfo:{
            status:"Canceled",
            pickUpLocation:{
                latitude: 8.9778,
                longitude: 38.7993,
            },
            addStop1:{},//optional location details like pickUpLocation
            addStop2:{},//optional location details like pickUpLocation
            addStop3:{},//optional location details like pickUpLocation
            dropOffLocation:{
                latitude: 8.5108,
                longitude: 38.7991,
            },
            pickUpLocationName:"Bole International Airport", // needs react-native-geocoding
            dropOffLocationName:"Meskel Squre", // needs react-native-geocoding
            pickUpTime: (`${new Date().toDateString()}`),
            tripCompletedTime: (`${new Date().toTimeString()}`)

        },
        billInfo:{
            rideFare: "340",
            couponSaving:'13',
            totalAccessFee: '10'   
        },
        cancelReason:"Changed my mind"
    },

]
