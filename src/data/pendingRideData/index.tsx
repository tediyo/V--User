import Images from "../../utils/images"

export const PendingRideData  = [
    {
        tripId: "1000001",
        driverInfo:{
            driverName: "Peter Higgens",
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
            status:"Pending",
            pickUpLocation:{
                latitude: 9.9778,
                longitude: 10.7993,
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

        },
        billInfo:{
            rideFare: "280",
            couponSaving:'23',
            totalAccessFee: '10'   
        }
    },

        {
            tripId: "1000002",
            driverInfo:{
                driverName: "Teddy Higgens",
                driverRating: "4.9",
                driverPhoto: Images.profileUser,
                totalRatings:"112"
            },
            vehicleInfo:{
                plateNumber: "C73568",
                model: "Hyundai Elentra",
                carColor:"Yellow",
            },
            tripInfo:{
                status:"Pending",
                pickUpLocation: { latitude: 9.0108, longitude: 38.7613 },
                dropOffLocation: { latitude: 8.9957, longitude: 38.7813 },
                addStop1:{},//optional location details like pickUpLocation
                addStop2:{},//optional location details like pickUpLocation
                addStop3:{},//optional location details like pickUpLocation

                pickUpLocationName:"Megenagna Square", // needs react-native-geocoding
                dropOffLocationName:"Arat Kilo", // needs react-native-geocoding
                pickUpTime: (new Date().toDateString()),
    
            },
            billInfo:{
                rideFare: "320", 
                couponSaving:'',
                totalAccessFee: ''   
            },
    },

    {
        tripId: "1000003",
        driverInfo:{
            driverName: "Leul Higgens",
            driverRating: "4.2",
            driverPhoto: Images.profileUser,
            totalRatings:"344"
        },
        vehicleInfo:{
            plateNumber: "A673412",
            model: "Toyota Vitz",
            carColor:"Silver",
        },
        tripInfo:{
            status:"Pending",
            pickUpLocation: { latitude: 9.0108, longitude: 38.7613 },
            dropOffLocation: { latitude: 8.9957, longitude: 38.7813 },
            addStop1:{},//optional
            addStop2:{},//optional
            addStop3:{},//optional
            pickUpLocationName:"Bethel Mosque", // needs react-native-geocoding
            dropOffLocationName:"Mexico Square", // needs react-native-geocoding
            pickUpTime: (new Date().toDateString()),

        },
        billInfo:{
            rideFare: "256", 
            couponSaving:'13',
            totalAccessFee: '5'    
        }
    }

]