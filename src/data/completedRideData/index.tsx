import Images from "../../utils/images"

export const CompletedRideData  = [
    {
        tripId: "1000004",
        driverInfo:{
            driverName: "Paul Higgens",
            driverRating: "4.5",
            driverPhoto: Images.profileUser,
            totalRatings:"234"
        },
        vehicleInfo:{
            plateNumber: "B23568",
            model: "Suzuki Dzire",
            carColor:"Blue",
        },
        tripInfo:{
            status:"Completed",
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
            rideFare: "280",
            couponSaving:'23',
            totalAccessFee: '10'   
        },
        paymentInfo:{
            paymentId: '1001',
            paymentMethod: 'Cash',
            staus:"Paid"
        }
    },

    {
        tripId: "1000005",
        driverInfo:{
            driverName: "Andrew Higgens",
            driverRating: "4.9",
            driverPhoto: Images.profileUser,
            totalRatings:"734"
        },
        vehicleInfo:{
            plateNumber: "A53568",
            model: "Tesla ModelX",
            carColor:"Green",
        },
        tripInfo:{
            status:"Completed",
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
            rideFare: "450",
            couponSaving:'23',
            totalAccessFee: '30'   
        },
        paymentInfo:{
            paymentId: '1002',
            paymentMethod: 'Cash',
            staus:"Paid"
        }
    },

    {
        tripId: "1000006",
        driverInfo:{
            driverName: "Bob Higgens",
            driverRating: "3.8",
            driverPhoto: Images.profileUser,
            totalRatings:"214"
        },
        vehicleInfo:{
            plateNumber: "C34568",
            model: "Toyota Corolla",
            carColor:"Silver",
        },
        tripInfo:{
            status:"Completed",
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
            rideFare: "320",
            couponSaving:'73',
            totalAccessFee: '10'   
        },
        paymentInfo:{
            paymentId: '1003',
            paymentMethod: 'Cash',
            staus:"Paid"
        }
    },



]