import Images from "../../utils/images";

export const PaymentData = [
    {
        tripId:"100020",
        driverInfo:{
            driverName: "Marley Higgens",
            driverRating: "4.8",
            driverPhoto: Images.profileUser,
            totalRatings:"145"
        },
        tripInfo:{
            pickUpLocationName:"Bole International Airport", // needs react-native-geocoding
            dropOffLocationName:"Meskel Squre", // needs react-native-geocoding
            pickUpTime: (`${new Date().toDateString()}`),
            tripCompletedTime: (`${new Date().toTimeString()}`),
            totalDistance:24
        },
        billInfo:{
            rideFare: "480",
            couponSaving:'23',
            totalAccessFee: '10',
            paymentMethod:'cash'
        },
    }
]