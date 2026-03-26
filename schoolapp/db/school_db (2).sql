-- phpMyAdmin SQL Dump
-- version 3.3.9
-- http://www.phpmyadmin.net
--
-- Host: localhost
-- Generation Time: Feb 17, 2026 at 11:56 AM
-- Server version: 5.5.8
-- PHP Version: 5.3.5

SET SQL_MODE="NO_AUTO_VALUE_ON_ZERO";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8 */;

--
-- Database: `school_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `attendance`
--

CREATE TABLE IF NOT EXISTS `attendance` (
  `attendance_id` int(11) NOT NULL AUTO_INCREMENT,
  `incharge_id` int(11) NOT NULL,
  `student_id` int(11) NOT NULL,
  `details` text,
  `image_path` varchar(255) DEFAULT NULL,
  `attendance_status` enum('present','pending') DEFAULT 'pending',
  `date` date NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `latitude` decimal(10,8) DEFAULT NULL,
  `longitude` decimal(11,8) DEFAULT NULL,
  PRIMARY KEY (`attendance_id`),
  KEY `incharge_id` (`incharge_id`),
  KEY `student_id` (`student_id`)
) ENGINE=InnoDB  DEFAULT CHARSET=latin1 AUTO_INCREMENT=12 ;

--
-- Dumping data for table `attendance`
--

INSERT INTO `attendance` (`attendance_id`, `incharge_id`, `student_id`, `details`, `image_path`, `attendance_status`, `date`, `created_at`, `latitude`, `longitude`) VALUES
(4, 3, 1, NULL, 'uploads\\cc0f46ec-095a-43f0-9b06-ada8109849a5.jpeg', 'present', '2026-01-26', '2026-01-26 11:09:05', NULL, NULL),
(5, 3, 2, NULL, 'uploads\\1c721b3e-291f-4450-9ee2-3f0cb7f125b4.jpeg', 'present', '2026-01-26', '2026-01-26 11:10:28', NULL, NULL),
(6, 3, 4, NULL, 'uploads\\091f327c-6b6c-4398-9157-7429f3958bf3.jpeg', 'present', '2026-01-26', '2026-01-26 11:22:03', NULL, NULL),
(7, 3, 4, NULL, 'uploads\\8c5e4dd3-1a0a-4c07-9234-35e29c1a0e65.jpeg', 'pending', '2026-01-26', '2026-01-26 11:32:56', NULL, NULL),
(8, 3, 3, NULL, 'uploads\\7c43119b-dfde-4ea6-897b-5de5e42a9d9b.jpeg', 'pending', '2026-01-26', '2026-01-26 14:21:09', NULL, NULL),
(9, 3, 3, NULL, 'uploads\\cc85e22e-a7fe-4495-a33b-c17cfe246718.jpeg', 'present', '2026-01-26', '2026-01-26 14:21:31', NULL, NULL),
(10, 3, 4, NULL, 'uploads\\0eddbbf2-79f3-4ba1-9586-d90955fb90b4.jpeg', 'present', '2026-01-27', '2026-01-27 11:36:49', '11.01815250', '76.96617680'),
(11, 4, 5, NULL, 'uploads\\f6c7bf4f-d1b0-4551-adcf-c21c59554691.jpeg', 'present', '2026-02-07', '2026-02-07 11:59:02', '11.01813130', '76.96618290');

-- --------------------------------------------------------

--
-- Table structure for table `evening_attendance`
--

CREATE TABLE IF NOT EXISTS `evening_attendance` (
  `attendance_id` int(11) NOT NULL AUTO_INCREMENT,
  `incharge_id` int(11) NOT NULL,
  `student_id` int(11) NOT NULL,
  `details` text,
  `image_path` varchar(255) DEFAULT NULL,
  `attendance_status` enum('present','pending') DEFAULT 'pending',
  `date` date NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `latitude` decimal(10,8) DEFAULT NULL,
  `longitude` decimal(11,8) DEFAULT NULL,
  PRIMARY KEY (`attendance_id`),
  KEY `incharge_id` (`incharge_id`),
  KEY `student_id` (`student_id`)
) ENGINE=InnoDB  DEFAULT CHARSET=latin1 AUTO_INCREMENT=6 ;

--
-- Dumping data for table `evening_attendance`
--

INSERT INTO `evening_attendance` (`attendance_id`, `incharge_id`, `student_id`, `details`, `image_path`, `attendance_status`, `date`, `created_at`, `latitude`, `longitude`) VALUES
(1, 3, 4, NULL, 'uploads\\64fac079-1e48-4bab-9fcb-a62f5df9079c.jpeg', 'pending', '2026-01-27', '2026-01-27 11:04:31', NULL, NULL),
(2, 3, 4, NULL, 'uploads\\ec406fd9-4b37-4828-9382-c2c14c83640e.jpeg', 'pending', '2026-01-27', '2026-01-27 11:05:20', NULL, NULL),
(3, 3, 4, NULL, 'uploads\\0ec23d2b-cd9a-4c12-97e5-484dc7624a02.jpeg', 'present', '2026-01-27', '2026-01-27 11:17:08', NULL, NULL),
(4, 3, 2, NULL, 'uploads\\2c58ab0c-d6e9-4a79-b15b-c8a32893e059.jpeg', 'present', '2026-01-27', '2026-01-27 11:25:44', '11.01815440', '76.96617770'),
(5, 4, 5, NULL, 'uploads\\20b8e3af-7eb1-4482-b1c5-3bd316b605e8.jpeg', 'present', '2026-02-07', '2026-02-07 12:00:08', '11.01814980', '76.96617360');

-- --------------------------------------------------------

--
-- Table structure for table `incharge`
--

CREATE TABLE IF NOT EXISTS `incharge` (
  `incharge_id` int(11) NOT NULL AUTO_INCREMENT,
  `incharge_name` varchar(100) DEFAULT NULL,
  `incharge_id_num` varchar(50) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `mobile_num` varchar(15) DEFAULT NULL,
  `password` varchar(100) DEFAULT NULL,
  `description` text,
  PRIMARY KEY (`incharge_id`),
  UNIQUE KEY `incharge_id_num` (`incharge_id_num`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB  DEFAULT CHARSET=latin1 AUTO_INCREMENT=5 ;

--
-- Dumping data for table `incharge`
--

INSERT INTO `incharge` (`incharge_id`, `incharge_name`, `incharge_id_num`, `email`, `mobile_num`, `password`, `description`) VALUES
(2, 'Incharge 01', 'INC_001', 'q@gmail.com', '987654321', '12', 'District '),
(3, 'Incharge 2 ', 'INC_002', 'qwerty@gmail.com', '4216533718', '123', 'NIL'),
(4, 'John', 'INC_003', 'john@123.com', '9887655436', '1211', 'Coimbatore ');

-- --------------------------------------------------------

--
-- Table structure for table `location`
--

CREATE TABLE IF NOT EXISTS `location` (
  `location_id` int(11) NOT NULL AUTO_INCREMENT,
  `latitude` decimal(10,8) NOT NULL,
  `longitude` decimal(11,8) NOT NULL,
  `sharing_date` date NOT NULL,
  `last_updated` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `is_active` tinyint(1) DEFAULT '1',
  PRIMARY KEY (`location_id`)
) ENGINE=InnoDB  DEFAULT CHARSET=latin1 AUTO_INCREMENT=4 ;

--
-- Dumping data for table `location`
--

INSERT INTO `location` (`location_id`, `latitude`, `longitude`, `sharing_date`, `last_updated`, `is_active`) VALUES
(1, '11.01819750', '76.96619590', '2026-01-26', '2026-01-26 14:17:38', 1),
(2, '11.01815750', '76.96617900', '2026-01-27', '2026-01-27 11:55:26', 1),
(3, '11.01815650', '76.96617520', '2026-02-07', '2026-02-07 11:56:28', 1);

-- --------------------------------------------------------

--
-- Table structure for table `parents`
--

CREATE TABLE IF NOT EXISTS `parents` (
  `parent_id` int(11) NOT NULL AUTO_INCREMENT,
  `username` varchar(100) DEFAULT NULL,
  `student_id` varchar(50) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `mobile_number` varchar(15) DEFAULT NULL,
  `password` varchar(100) DEFAULT NULL,
  PRIMARY KEY (`parent_id`),
  UNIQUE KEY `student_id` (`student_id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1 AUTO_INCREMENT=1 ;

--
-- Dumping data for table `parents`
--


-- --------------------------------------------------------

--
-- Table structure for table `students`
--

CREATE TABLE IF NOT EXISTS `students` (
  `student_id` int(11) NOT NULL AUTO_INCREMENT,
  `student_name` varchar(100) NOT NULL,
  `student_id_number` varchar(50) NOT NULL,
  `email` varchar(100) NOT NULL,
  `mobile` varchar(15) DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `location` varchar(100) DEFAULT NULL,
  `description` text,
  `face_embedding` longblob NOT NULL,
  `photo_path` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`student_id`),
  UNIQUE KEY `student_id_number` (`student_id_number`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB  DEFAULT CHARSET=latin1 AUTO_INCREMENT=6 ;

--
-- Dumping data for table `students`
--

INSERT INTO `students` (`student_id`, `student_name`, `student_id_number`, `email`, `mobile`, `password`, `location`, `description`, `face_embedding`, `photo_path`, `created_at`) VALUES
(1, 'Kumar ', '', 'qwerty@gmail.com', '027461911067', '123', 'Padiyur', 'Summa ', 0xb7e9223df4d8e1bd1b60893b50da933d1e6244bdb398d9bb990ef9bb54414d3bb68c0a3c255b8b3dd5131d3bbc4575bcfadeb0bc8319a3bdd01dc9ba468a103c403d17bd3c441a3d2c731f3dd9d117bd7cf319bdbb669e3cdbcc353d38710ebd603aa4bd9fbcac3d6f03563d31ac9c3b1a379a3cf6db2ebd644dc43d0be8d6bc128176bc8055de3d34da143d588e64bcd92b0d3df95c583d703003bd7a8038bdeb553c3d9c8152bcfbe23c3dd6ac1c3c2a5c87bd2e4319bc0bfd91bdc2e3383d1835543df48493bdfcc17b3d92524bbda63da2bd4354533d619fb33cfba094baa7b427bcae11adbc1b69c53d391c94bcbfff853caeecdc3d79ad793c240e23bd550f27bc964e0fbcf26a28bd833858bd5a94bebb49a3eabc97bb323dd7af223c9f888fbdfbea213d57ac743d7960073bdb568cbcbe03ef3c76ed8bbd020a70bc918c3b3d3188433dfa040fbdddacc93cc5dfcd3cbcb37d3c07ad543dd41bd83c1c056c3cf7b8b1bc32930bbc17ce593d823d7e3cece4b9bc0ce8d0bc918e103d095af73c9a26e13c025cfcbc6815e0bba1e2f8bcef9a0ebd7dd7f3bc9956423df55d473d89629f3c66ad1bbd9b7a57bd02f914bcaaeca0bd39a7233d0bd4eebc4d1b843c8782e73b5e45263c28afcf3ce0ea9bbcd9f0b03c229c16bde5547a3c784599bbc511a6bc1a5d4f3d46aecebca1f94f3df6c0d1bc27ac48bd3f243dbd212ca1bcc84e623bf6bd803d8b1db2bb06065dbcea829dbcdf2f0ebee647b43db93486bb6a38bb3c43e32e3d82804cbdac3d03bd98e76b3ccc179e3c784399bc24cd84bb8e4a023d4129423d230695bcb1b5bbbc593b493dc1e402bc53952b3d419680ba4452013caedbf7ba830188bdb0775e3d073e743de8a79cbc930777bb83f9d9bd9e1c133dcf15c4bb3e3e54bd6189adbccbfe86bdec2cdabc1f73b3bcf46a0f3d47f18bbd05725bbd8003bf3d23225f3dee4cf1bc134842ba5c912a3db95729bd11716fbd4c5707bd5346c23c1f188fbddc3b58bcb752873d2e00babc9d5b0b3b4ecd4b3d60ba853b7811a7bc96b31c3a4b2385bb57e21d3d7ae4aabdeb22cc3c32f4c7bc9232c63dddba33bdb0053bbc69d70dbd6d6b2dbd78192cbcfadb3c3da2462ebdce6a4abce0b524bdd9703fbce7516a3c5648e33cc937b4bbd29aef3babe1a23d8a12213d6f0d053df3037dbca5b71abd1fc6fdbcab0d42bb82a93e3c07aad4bdeaf9dcbca01248bcdfff22bd26cfe4bcc79d2bbc9f92633da6d1a23c67e9523dae212e3c47a679399e22e33c3624403dc7df54bdf7e2c23d39774bbc6bbdacbd36425a3df2468a3d657eb3bce2ed443deda6253a9d9851bdf1621c3df5b1663d148d08bd376595bc39f22e3d34cb403d292ff3bbae6ec7bcf547b5bcda9b70bc80026cbc89a4283b8086b7bd68b65dbc368da33c54429b3ce50963bd78545a3c54264f3d947f2f3b3444b23d047fd83c97cdfebb06b3bcbd850cd1bc7c71ecbcf4fb82bd0d74b23d79869bbc38a48cbbc8a425bd86e3b53ce563593c2a13d9bc6459c0bcf3e0ec3c33b738bdd1692a3d4324b9bbfb1730bcae43673ce27f433c7de682bc3bc61dbc41df713daf3d123c73e4373d68413fbd534bb4bd21022f3b0e72f1bc6a78183d5d1558bb2f7fc5bdc16d30bd58b69fbdbf5ac63db0b1353dde35993cfd13083d659f01bc91c3fcbb345032bd9435c7bbb3cd403dc163c2bd78a3e53b635b51bb2488d6bb6de3a8bd14993e3de1f82dbcb723cb3cffa82dbd3e4a873c6785203de58a1abd518afabca5252cbd2a3c603c54c9afbc6a82873c751109bd96ba263c26f4af3c9996143d844eb4bcccff07bdee228b3b7d13a43c809cfcbd11d4383d8db5383d610f1f3da13cb03bcf698d3d24e6083dab3c373d86b4d43b8c23a63c906e613d1a45d6bcd1a2593c72c0ab3cff36043cf2958c3c3a01223d942fdebce4b59fbc4fd18abb4911ae3c622f2bbdae555e3d1a5a6f3dd09357bc94a8b03d5490b5bc0dc8cdbdb28a933d21e04cbdce18b1bc7b43b53b26fbacbb83c7713db8aa2b3deb6253bc52ed4c3cfc291d3a4b7f8d3c22dfb3bb6446bb3d17db1b3dac4b1ebce24f35bdd4ffe33cb7f6803c2f8798bc2fcfa43debd96c3c6d87bb3c23224a3d4987b4bdb89687bccb56a8bc7d0380bd7f8740bca875a6bd0295073d43dad63c27870cbd7d30a43cab24033d6c0bd739fdda77bdd3874abdddb92d3ca17d803a92ea4d3dd5340e3c82ec333d37f980bc711d44bc23cacd3da155603d3f52973d075d8c3d67a826bdaa3f613daa8b143d4aa78d3df0531d3dcabe473ccfb0f9bce8d22abcab45d9ba4ff5f93c4a0e213d97ba1bbc28fed9bc2677983c8288a1bdffe95a3d7a6197bd4d95c83ca7244ebcd3763ebd3397513dc801e6bb8f6eb0bc302e043d52f289bd6a806c3c7796ca3d3b4e99bd9c5131bdf52992bc0d04b83d6d1c703dde168b3ce21b90bdf024b33c13bdf23bbdfbe33bcf41073bf405843d03bacebcc08a553d4571403d1cc5613dde53823cb07d85bc02d4c2bcf2db2b3df88f133d05195f3db123f2bb1f1acbbdfee8453df0d07fbdd300b5bd9ee5ec3b139204bcfc254a3b7d89153df1641b3c15df15bcb04dbabcdfd0633d69f30cbc7f7bd1bc22a059bc09471ebcd5d56bbcbdab12bc4d792d3d4e17acbcd3a28abd21a4073c434d0b3ce252993dab5053bdd8d893bd70e415bd60ae993d547f3d3dce36003c2b9f53bd8e166ebd32f243bce5d7893d824710bdc77431bd4c20e1bccf49c1bd1957123db48f013de31e853dfb79103dc4334c3cbde9303cd83150bac14e82bde57a2d3d437a4dbc00e8043e9da9023e840dee3b9524833d348456bc9a0943bd41deacbb2acd9fbc, 'student_photos/student.jpg', '2026-01-13 18:54:08'),
(2, 'Pragatheeshwaran', 'Pra_001', 'Pragatheeshwaranwaran@gmail.com', '1234578916', '123', 'Padiyur', 'Nil', 0x585d083d08afbabdf5fbd63cc5694a3de40688bdff338d3cb5c6613c65ef0c3d6bbbae3c22f5453d50c906bb65d22abcb5e1a6bb7ce1ccbdf03802bc114e8e3cf5e1bebcd418823db288cb3c2a3c74bd9c62ccbc59a1233c4fcd393cbd8070bb04ed94bd0068ae3d10a7933db4a0463cfcdf603ccefe73bde390c23daf40b33a794c653cdf0ede3dbb8cc03cbb9d31bd1a809d3a9cb65e3d62e34bbd327a0bbdec1a683d49b6213c31ebee3cb84d0d3cf68060bdfc3210bc5d54d1bd84c0473daefc693db57b45bd0135733b47363fbdc7fe99bd9a20523da003673c2165c0bc330a2ebc48311ebc35e0c13d145885bb85c23abbe147ba3d8f6a143d994f02bd0de130bc3b2168bcfb7a77bd15f103bd887566bd3fd7afbc98b4363d2a90253d60be89bd35c8333da6eb973dce4e68bce60bcabc0d63143dc752cebde811b7bcc46d843d3149a93cbd1478bd90ce683d097fbbbab1c7223d80b2323d5633083d2870fd3bc1dcd9bc7312133c2830753d512bc4bcfddc5fbcd3e176bc8120a63cb3f4b23ce8b2593c9b82b2bc9fdc1bbca0633ebd56ebf5bc273660bc9135203dda6b2f3df27a2f3de837fbbc84d997bde2b50dbc77ad9cbde2d3073d267502bd6a5331bcbec9543c35c7e93cb8cd043c56cd7abc7e8d003de9a6cdbb2f5f743de4bdbf3c5eb721bdac71763d258577bc21486f3d2d2e3fbc25681fbd92bc67bdce470fbd8c5807bcf30edb3d04cfa83cd74aacbce7587aba1aa7ecbdfb509e3d00f3d1bb08f4a03ca8940b3dca6812bdbc1e97bdd648a1bcba494a3de3842ebd0ffcb13c8bf6ac3909c45e3c239e923b4dc555bbd2f5653d0563993c97a1953c4b7107bdb643d33c38a9ffbbe7e885bdb2cd463d10d8ad3d1b0d0abd01e228bc20adcbbde969d33cd4f937bace24f6bc1e5ec0bcdc2d80bd4229c4bc421debbcb4d7433da05c96bdd51022bdf205be3d4ea8623deca85dbc4220b3bc70f28d3cd018f0bcdc9c8dbdba9461bdddc5a53c64005ebdf42ff53cef16003df39f05bd791812bcef2e1b3deace823cc423dabceaa5b63a3e12b8bb4594683c8f30c5bdfd640d3c2681e6bc9f2ea33d38ab99bdc30f843c277775bcf898f8bc7ae2ddbc7252dd3b31e365bdc51d9f3c427219bd1a4fa9ba54e9003c958707bdda3ec9bc50a3ccbbb0e0843dbe46b83c1011473d8d35fcbcd36a84bd96e34dbcd88186bcb2aac7bb0fa776bdb0a572bdd442813ca89279bda9c517bdce9288bc73cb5a3d47b7fcbab63ce93cded6143d4659563c1e7b1f3c2ae5133d52153abde793c53d429959bb53f641bd8592883d1223d83d8686283b35bc523ddbc691bcad819ebd33de093dae6bbc3c88e889bbce5eb1bca432243d9476a93c5b489e3bf03b94bcccbd29bda13583bd7ea7073ddb60973cd6fe6ebd0f500dbdd22eef3cecbb733c712decbc8bba0f3c1f69663d53e9983b4349923d2fdbac3c2f90ea3c3e6865bd739731bc4a195abd00451e3c3ca1cc3dbcbad8bc213058ba7ba6ebbb6ae1793c703c953c17f301bd9c1d8fbca104133df3bc1bbd7621043dc981d2bc9a38c5ba6a02ab3c6d0a0f3d4884113c7607a4bcaa7ae73cbfe3f4ba0210ca3ca10f47bd59fcfbbdcceb9c3c0b2fc6bc044abb3c99a1c03af98accbd9c4398bd737982bd830aa63d9d9ace3c095625bc2540d13c0ae77d3cadd59bb82dbb3fbd007737bb2287003d3f31d7bdbbdafdbc87d1073b0951b8bb7fc470bdbb3e403d0a2d123c584c943cf52a5bbde623523d25bd633ca96774bd0aa24ebd68dd48bdaede813cd0bda9bc97c9d0b9ca3358bd1e09b0bc3589803c82e1123c591e3a3c1a90b73cf02b073d5f2f863c378c0abef439923cc3ec343c115ec83c823c883ce977203c7000173d58086d3b63ea123d45ca223d996b563dce6368bc2530afbc7383413d4a42513bb16d9c3c95f2123d89fee8bc830160bb288821bb0c4c4d3df9d522bd5e44383df5d16f3dd89d7fbc652e893dd479debce19de9bd9926b03db53e54bdca70d63b7171d1bc54f880bcdcfa4e3d541e233dbf1918bd284870bc36cc17bc894d873c5507a5bbe1f3b53d7598be3c124516bd6bf0aabbb6d8d63c7930aa3cfdd0daba50f4783daa4b103ccdaa8f3be901803d00ef97bd3c654dbaf41f9bbced3531bd9c3a543caa9ea1bd3e61d73cd853a83c46c796bdfacf1a3c33400b3c5e7571bc728bf3bca3da2ebd9cc8e63c338f94bc8377553d6a0e22bbce7a493daabc7fbc582e29bce32fc63dcfbc2a3d603e1d3d6a33aa3ceabda1bc799d703ddfd57b3c88b04f3d8f79b43c1c762c3b1f272dbd90dfdcbc86c5c93cd2c4c33cdf8fd63c79a64dbdbbbee1bbfbce1cbcac817fbdd0875e3d34316abd456c4d3c2e1a0f3cc05d30bd66cd803d74ae15bd948636bc1519dc3c97786ebd63d2e03b007b763d419551bd44a586bd2b0c733cca198b3d291f723d94b6813b22f295bde0df293d353decbc6ddf443cbbd613bd785ea43cdb743ebd2fc4303d9995063c0eb2f13dd19d523d5032a73c4d3dc9bba852523d70ac0a3dcd9bbb3d613e6ebc7d34e2bd5ca62b3d1fe092bdfc60a6bdaacf8c399a55debcb5b5523a92584b3d7a2a2e3d86901d3d19bb3cbd997ae23c0b3a6c3cb44da2bcc14239bd6ffa9cbc2d30cbbcada69cbbe2c50f3d7e8a54bdafd541bd8eb4933ad367f9ba9159863d517875bddb6a8fbdb6dd39bd8f207a3d8ef58e3df412813c750cfcbc8d8d25bdd7d3083b9da0473dd58220bdd6d989bc51d04ebcf1e1b5bdff7d233dcd6f3c3ca7a2813dd4018b3de535073d445dc4bb1cdc803a047880bd90645a3d0bd1153d3feaed3d3917073ed3cd0abd1435f53ccc0ba7bcf25516bcdceb1dbd3bd35fbd, 'student_photos/student.jpg', '2026-01-13 20:18:08'),
(3, 'Sanple', 'Sam00123', 'samplegmail.com', '91 9361876777 ', '123', 'Tiruppur ', 'Checking', 0xece19d3dc27de2bd404c703c97b9763d0ccfeabc3ff7313dd81b14bd63dfe83c191ebd3c844dd63cb6c963bcaf2f583de637dabc9b0bd9bd132807bdd850263b3c6ddfbc4f07973d1a31823d95bb1dbd2e1a29bd7b391f3db218253d5a894c3c42ad74bd5b10de3dc5d5793c2a07583c74f424bcb6558b3b9e84983db4d038bc0ac4213d9f0edc3d7e40903d48722fbbc074ad3c8837bd3c5f178abd029d18bc6f28d93cd498403cc52f2e3cdd704bbce1f492bd09a927bc6df9b1bd4546433da5b83f3d3a9801bdd1ecb03c384b0fbd866d88bdfdf6f03ce65dfa3c38f4163dcf0c6fbccc34bebc358cb23d2ae188bced93213c479df83d319cb2bc2e6c5fbc554b50bc12c2d1bce8ab74bdcc6259bd3669233ca8540a3c1a56cabb1a7dbe3c46e626bd6372493ad5c2183d95f20ebd2cf4c5bcf9c14f3ba7538cbd0ca6503d48e0c93c0a1bb63d16a64abd38062c3d25c2913c9c89e53c898a4d3cda924a3c3dcca0bb2833503c1b5125bc31d4963dfeabbbbb3453d3bc1f8189bca5b050bab6e349bba8905a3dff1210bd03e5393c6de222bde3da11bd088609bd0845913d5a9a2c3dd8db32bc51ec47bdacad44bdefd9e8bcd6844dbd31d88a3cb1f211ba6c6455bcc64d043ae2f5e43c6256903c88dc70bc66e5843c037b00bdfecb193d3310703c453d85bc38b8093db5a3bdbcfcc7103dd469143c162d373b39f54fbdd128113ce99380bc60c3863d22b6943b35041dbc768bdb3b3a180fbec559df3d016bc03cf51109bde621c93ca44f06bd13bdb3bc1be617bd6df4063db5427abc0a5b693d8f96cebc044f633de9f6f43c021646bddb3f643d52eb30bcc9f0afbaf73aedbc23ab2d3d4c83b1bc7dadc6bdd6506a3ce362293d230a14bd01d5dabb2d8fcebd6ca9f93c9309aebc6d7209bdcb04be3bb24420bdde984fbd8084ddbc6218823deb649cbd0b12a9bda858c23de89f193c22be3b3c2b7a57bc33d6d43c6b714e3c00d25bbd87415cbd519b703df90f03bdb1b8383cbb8a3b3d58e559bd5b302cbc2f9d0a3d0b5cf53c41c9cabcf76b853b3d355abcfa608c3c5f36c1bddbca163b7f0dedbcb8c8ad3da55f26bd820a753cc2cfa6bcd00f49bc9e43c8bc77c3193dfbad5abd9a9383b9b3c370bdc21a17bc765b173d59aabb3c9a124c3d16e3dc3cff5c223dae9dc83cb323253dd6f982bc575b47bdbee4a8bcdbb2c5bbb0d0f2bcb09171bd929c9fbb3abb6ebc907e0dbd490bf93b4cd7303c1c3a093baa9d483decc3f53b282718bdfd3871bceb10d43cf2a4043de2b95cbd8e04c33de1f3223d7e11a1bd8a40553d2d939e3d371fe2bc82363c3df2b4563b84e661bd5a36c5bc05763e3dee541abd0119f8bc5d9efdbc8f791a3ded380e3ca0534c3da9d77ebdf93696bbdd068c3c042312bc43ff93bd1d4c77bdc1cc783d24c1293d7f7839bd3bb28f3df937cc3ce6591abb9938c63dd0767a3d211b1f3cbd6582bd06b52a3b075e7abc8b7bfcbce49acd3de9c420bd24ea923c951e11bdf519273bf45bba3b7d76b8bce45769bc9fce513d34f74d3b87bc113df554c2bc1d0fadba92d9223cba23fa3c304f39bdbbf1e5bc9e28f03c7bc4a03cdaaf853b5dd966bd0a86d1bd47960ebc083355bdf3d1113d5cc301bca89ff4bdba1959bcec84efbdf73d693d8d41213d37208abc4f74c73c17df1f3de09f193d1b767ebb4ace02bdd542263de02481bdb6b20b3c35ae00bd346c953c427d89bd8300f33cc287b53cc9086bbbb18c10bda80c523c638c5d3c1d663dbdab8d3ebd6f85a9bd23f7963a46f9d2babef6bfbcfb8612bdc2c97d3ce719b53c468f1e3d4453b8bc0eeee1bc1ded7fbc5bf951bcdc1ffdbd8b1dfc3cc7f6383de20bdc3b6a70353c9a5b933d95a1933cd46ccf3ca55f5e3da085b43c66125f3dde966abc4f4f1fbd88f1253d0e0a67bce7bfd53c07ba913dd9422dbdb5fe44bcae38fcbba83fda3c4f61b5bdb9cc8f3caf26b53d118085bcc54f7b3d5cd3ccbc47bae9bd21bb2b3df8318ebd299bba3be325fd3b573b9eba975b9c3cd763973d51dd683cafe2b5bc82df3d3cd64e113d134894bc52af1c3d5f99233d076f09bc2d9e2c3c721b6d3c92c49c3bf68d433c748b473de8af75bb99a1ce3c9fcb723d7d0d89bd6955383c7ac8a7bc89ead5bc1889863c0f7d01be108e653dad3c853dec8dc9bd1441d2ba93824bbc3efacf3bf551b4bd071ec1bdafa2763c9b6bf2bc74d42a3d9e27e9bc73bc7c3dae4020bc681abc3bc24f843d76ec083d29f8873dd688893dc24625bdd495333d088c653d3dc1563db885d13ce776843c71cc3cbd8eb984bb0798093b0114363c03f4833d1ede05bd16c7edbc53c5c8bc682993bd0e88633c3070cebc91e529bd7c8387bb4c51bcbc1f4e183d1108d5bce11239bd682b0a3d62f764bdbfd9c43b08838c3d345580bd3dd132bda087d7bb9224a43d6f968b3d8672413c883019bdc4cc133db46bc2baab44b23c64eeb1bcca1c6cbb54e4933cce823d3dc884493dec9a8d3d5a4a813c958684bc368925bdd3bee93ce3deb83cec301f3d1f419dbc7893e8bd017aab3c5d455fbd731aa8bd444a8e3c42cd48bd0254673c5c119c3c0ac8e23c88a6073d66c52ebde3d33e3dc6b5963c71eaf8bcf0ef31bb5a4ceebbae7a0dbcce5c2abc13df853de60da9bc91e36ebd78f17a3cceb675bc3998c23d01acaabc28408abda33861bdc8816c3d447f253debce273c1f9149bd86f19cbcabf75ebd84219e3d1ac48abd5fb1ecbc8d9f0e3d1604b3bd8a12533d116d433c80af953c4421f63c1bf861bcdfe2b3bcf9fceabc885df0bb82bf4e3c9d12803ba3e3b33d2974d73da63c46bda8d44e3d1bff02bd72d749bc8cf4ab3c0a7676bd, 'student_photos/student.jpg', '2026-01-26 11:13:21'),
(4, 'admin', 'admin', 'admin123@gmail.com', '+91 90256 49565', '123', 'Covai', 'Nothing', 0x060ba73d54f1d3bd134b65bb950a5b3db142c1bcd8e56d3dfa50c8bc330c0e3d387a9a3c75d1253d26094eba88921d3d9f6372bc749cd8bd7561cabc6f4f813bcb4d02bdd874993db0505d3d8dab05bdee602cbd80ca1e3d2183173daad9d0ba9f4c35bda397953d5bad8e3c1b7c133d9a6913bcca5eb03b9331773d5a649a3b806d013d9ee1d53d51faa13dc30899bc2b9d8c3c71c8d03c730368bddfb228bce43f143d01663c3c39365a3c3d0d2abcc4d2afbdd25e3abc44d8abbde411213ddab8473d8f5202bd1b317e3c614409bd628284bd51c9943c17d9253d2e28293d7bfa083c070cd9bcd064a83d19ca23bd19b504bc800f0f3ef4949ebce583d7bc4f995b39a390e9bc8ac806bd13470ebda915533cfe63f33aab9b2dbc02f73d3c23c086bd7148dd3a1d9e3b3d5e7ec3bcf2c7c2bccb0a043ddd7797bdc841043dbf47b23c8eba903d0b0f72bdc330213dbf8c013c7028d63cf8e6023d8e8b883b93bc373cb34bd73c96b6f93baf865a3dd35658bcd8d812bdfa8a82bc6983483a5c8a113b199a863d9fa203bd9676633bb62d16bd2b25f9bc87c41fbd37a59a3d4fca793c10ab0abc4e9191bd280682bd79fe08bd06f570bd9ebf033dab8a57bbb4588fbc4bc9ff3bb32c173c08f1393c138788bc654a4a3cd5d00dbd62a7bd3b0df6863cf6b96cbb2e5d0d3db5c7cebc9cc62e3d815996bcce0b4bbcda483abd66529d3b08f8fabbde79963de8048f3b947f1ebbdbb2e2bb377b02be877cf33d6d38ea3cd7074abd4f00cd3bfcaabfbcfbb2e8bc552513bd9a81d73c93c97cbb26fd563df97ee5bc68508d3dcfac2c3cd46a4fbd507d4c3da83273bc89d39bbb17ee8ebce0753d3d14ab13bd2f51a4bd03a4853cc389323d6df53cbdfe02bb3c860abfbdcfa4ff3c345955bc8ffd35bdf0af573c13221cbdff7440bdf4d439bd3bc5803db5415abd006b68bd6545ad3dc0ac383c2c60af3a400466bcad3b863c573ec23cddb5a5bdd03e88bd5286733d997866bd872da73c90b4603d76633bbdc669db3b6f15783de60af73cc15d41bc907048bafa472dbc2dcff23bb648c6bd2ca0e7bb2f1218bdc18ea43d20ba04bdfaa1af3b873fb0bc7b3919bc4f6c9bbc623c203d0d0412bd054f573ba61845bddf96833b81cdcd3c8430833b55e3ac3cd4119f3ca8010a3d1f43983cb2f4123da8b556bc691c67bd09fc0cbdbfd2243ccced06bc42fa88bdc99202bde391bcbc684d8bbc1d1a153b5937223c1da1153cee012a3d4f5cf23cd6ee12bd17ad1bbbd772a43ca610323ccac693bd67a9c03d173aa63cb93683bd97bd703dcbb3bf3dc7f703bdda6ef53cfd8571bc823068bdcf63e8bbb92e753d949ebf3b0a0f25bdd33fd4bce08e353dfa1d473c7602273db5b53ebd330eafbc76b7dbbb19c9a73b9655a0bdb8ec67bd402ef03c2fc5083d19ee89bcb0c75b3d6e0c503cbaa315bcd4fec63d71025f3d9b6b2a3dbdbe95bd437ac8bb0e2039bcabda46bd3989b93d3a945fbde3c5873bcdbaa1bc00a058bb490ef53c43b6c7bc24c809bc3b065b3db4f503bca1360d3d33e3f33af31b9c3a0aaeff3ccaf1cb3cf4e60bbd44ca73bdec351f3db971323d25e3823c2e1b80bd687ef1bdc01bacbca94932bd65d1ad3c0f732abc14e3d5bdeb190fbd58ede3bd74bf873dbc005c3d633a82bbdf97e03cb2e5c03cda9fef3c1c759cbc226b12bdd4776a3dde1184bd4eaaf13c364106bddef39c3c107991bd60e81a3d74018d3b5b09d1bc138047bd81ef573bfedc813c13e154bda0eaeabc4ff295bdf4f2733c4ece9ab966e000bc625105bd81940f3d673aed3c377b233df17550bcd251dfbca4994d3abd5f90bc49b30ebe86c1813cdedb2f3d90f7683c1d17823ce4199c3d526bef3c2b1f2b3c49441b3d2caea13b1b1e753d8576c5bc440927bd4e64543ddc0ca0bce77d003d5b778a3d772042bd0c2334bb6de8f43bce25e33c663f64bd09b8113cfded823d577894bc2bab633d53840abd708afdbd525fde3c322177bd5dd77abc5cb0aa3cb571543bd00f243d358e963d4931953c1a44aabc9b6ca23cb3e1be3c750e96bcdd051e3df7c5773dadba083b5e07a33beb36df3cb5a2b63c473bcd3b19ab3a3de7c7ccbcf6fcee3cd88e673d96f173bda568e7baeafea6bc8ec8f4bc80a4403c11a809be01345a3df9cb423d6a119dbd846149bc191f2fbc2b6d0d3ccaaea2bd095cc3bdcad80139fb86fcbcf0e5e13c0d7b47bd77366b3df02123bddc85943c420eb33df831603d3593973d64fd8f3d08bd5bbd01c76b3d04ad403d8662913d661df13c28ed6c3c015c23bdb2043d394cac0b3cd7d5913c6b193c3da61bd8bc5e2c48bd20ee94bcc1bd67bdd26acd3b5df39fbc850f38bdc2432abcf5d4febc302f193dc833b9bc74fe53bd57cff03c1ac97bbd21661cbc4722b03dac4c46bd8cd72dbd1ba969bcc4e3b23da7d08e3d31e48b3b7fad0bbd8bd7033de1e0013cbdd32f3d3ecf9a3b035e50bbff445c3c6324303d73f9393d79ca733dbc42a23b0b57acbcdbf4febc3a318a3cd6ac263c9a4c513d865790bc076de3bddeabc63cb6f479bd7c3192bdf01f043d4f2d1cbd8c23373da855193d3745143d96d1ef3ca50941bdfce33b3d74eace3c704134bd6e6fa63bc4991f3b36a018bc6fbbb0bc5403933dbbf4abbc14e8aabd7aa1303c0bc12cbcdec1c13de911bebcdf367fbd83368bbd5249743d6840443dd150c53b146c54bd40dc92bb190c1bbd05698c3df78c82bd24ee00bdcc99163d8989a9bda584fc3cf332d7b931cefb3ccd71e83cfddce938e708bdbc0db638bd53ec3bbb76c3903c190451bbe9368b3df884e63d1f3ba4bc5f8b483dcfc301bd64637abc37da5c3cc37d92bd, 'student_photos/student_bda916136d324ce8a9e9ab11d827f88c.jpg', '2026-01-26 11:21:20'),
(5, 'Kavin', '23129027', '23129027@srcas.ac.in', '8807495785', '1211', 'Avarampalayam', 'Sri Ramakrishna ', 0x18a4143bbc5ad2bcf145943d0b58e33cfd8bd8bccb684e3df294103dcf6a563d85b30d3df5e5e6bcc1a24ebdad3c573de3899cbc1cff8abdb16f4d3d45b289bcf36f9eb9b576133dbdcf2f3de711653c694e50bdd982dd3a828f213dab05243dc64c38bce69ff23d98ef1d3d99181b3dbf35213c59fbef3d4719523dafe7b5bcadfd893d18d4163bd760a4bcb6e9303d2c7375bc5d99573d6b6d38bc1e4bfabc75680d3d123b20bce0033c3cfafa83bdf103bdbd3fe53abdd5695fbd99648cbca8b9e9bcd43ab4bc784eb4bb19b405bd54d65fbde77285bda10e513bc150623d105b583deb68a2bc7bfb62bdefb6173dfd31133de5ec33bddb1694bc8ec58fbdcc51e53c65f401bd7e0043bc696f033dfb22003c255e083d3548243d4ebb4bbd2cf7773c0448fbbb6e5337bd430eaebbeb7483bdbe97653dde6cdfbca5138a3d3245b9bcad10933caeec653cb209153deb5397bb79a407bd97468c3b0d54f53caeb3a1bddfe280bb2a16abbd660a163daade773d3a15c8ba6b9fdcbc76d1063b0717723ceee118bc4537c2bd08210dbd395ceebc0d0d75bc7e93e4bdb02d383b783f663c724c503c49ab463b7fec853c8926d03ba59e35bdf564db3c8472a93ccf90f0bc137dbc3c52daf23b62b427bd3b16e83c8653d73bd5fb33bd335a383dd00f783cb74fe73c74532dbd7f99d73baadebb3c3d4f20bd5776133c47ed2cbd50ff813d0bea0abdba9bc13dafd4d23c5b0d8e3d90d98bbcd7ca2fbe38105a3db8ac223d50070bbc61afbe3a6f582fbcf1273dbcecc76dbd74be3b3c6d135dbdf62e77bc571292bce9c79d3d4fab163daeb928bc9adea43d6f93b3bcc6c11d3d4d61d83755479b3c2f4231bd097861bd62062a3d337bb33d1101b03cc0d27dbd3e642fbda7ae323cdc1fcc3b273b0abd8a3f06bce0052b3ce8d687bd4d0254bd644a4a3decc81abd1bbcc7bc8b3094bce1f8473ae166623debb7e93c5f69743bbab5c4bcaa51663d8c3443bd7a570dbd1845f43c5247923c43efbcb92de324bd0091e6ba1d74c43c554e97ba2e9d92bc0ff159bdd909dc3d99a2063d41c8a4bc7474a2bcc46bf43c751e953d20d7063de65d3e3dc19eaa3cd007883c07d1783c4a294b3c018ba43c99454ebde4a6e5bb171c5b3ae5a20d3bf6e5043cbd948f3c3e7b75bc5ed10e3d35fcab3cd429d73c3b4782bda27b73bd44297ebdec659cbcdf6937bdf2f862bdad55a23c3cf5dfba83738e3c7be3fc3c56ee313d24bb5abc3fa776bc4a9397bc04f928bce9c5f7bcd33870bd4412723c3466b2bd15f9593da2a5c83dee13143c72db4d3d765ddfba290edf3b97f5963d60856e3ddf8321bdbfdfc83c80bbab3dfdca1cbdfc7d103d7153d8bc8a290c3d7df8a63deb82363c315affbb4d2feebc064fb63c4fcc82bce26481bca93076bd66685e3dee7ff1bc3405a1bd257e9a3c7b6b23bcba9296bdaf93cb3d4dce983d60195dbdfa23adbd28bd0ebc46304ebc3801c6bc864e9d3d69ff86bc7129183d0da4b53b8dc988bd63a6e5bc749365bd4c00cd3d3207b83d0c30323d7223c6bc250094bd6070443d03b74ebd86fa37bd9455a7bdc6c51d3c7d71933d012f82bbd60963bde505263d92c932bd7829bbbd3f498fbd50eaa7bd2a4127bd61ab95bddab32abdc354cfbd30aa2dbc6e12f43c0c510d3c15539f3c17de823be824d73c4eed66bd37433bbd00d180bb3fdbdfbde6aad0bc81e8283d1e8e93bcf7c420bcb7005c3d3aa42a3df2cfb93c58aa3cbd459c52b9e279ccbb33422d3cdfa2b4bc28778fbd12fe483cfb80823da242efbaa469cc3ca14717bd143a1f3adb21d93c831c9d3c38cd66bdd44c1b3d50842ebdea19d6bdbf82f83c74c007bd48eda7390b72c1bc1dfd723d091cfb3cd3c6403c157e193cc587623d574a913d1cd449bb85c196bd223dd43ad7b2073df0013abd3175ff3c361146bd18c88b3c78801c3d139e3e3d1bc47dbdc2a885bae7df18bd7c3c1dba0d7a9c3cf6f469bdeaedbdbd4df9f43cca3fa43ca78d863d65e98b3d81189a37931d503d52efb43d91f5ecbbe5515abd4bf026bad9c5863a5935a3bd731a1c3c4e31483db7dda63dbdb8863c8c02c9bcf9d8f2bca60ed33cadd700bd381cc5bb05e54c3d6ffb0e3cf808303c3585683d0333e1bc03e60c3d4411873b6b001e3cb8890f3be02c973da78cdabc55ee78bc857f1a3c0d3657bd6defd63c01da57bd3f8c373cf92f1bbd3c35823c1181ccbcc57b293d55c54b3dc25f8fbc34e9643d815220bdd03d893cecc167bcef2a093d91639f3cbe9f883cc4464bbce280083d60c8e83cd521d7bdcbd7333dab848fbbf890553b94b0b53c0fb35bbcc708843c51ec94bccb9268bdaa24c73c1bbc86bd7fde00bd2226233de87fa4bdde294abc2ef608bd2372753bfb80893ca85de0bb40e989bcf3ec6b3d376196bd0554b43cf5846fbc51a5023d84f796bcfbb926bdcbd667bdcf8c8d3dccd643bd23e5023cc67391bd8c5d2a3c2c39953c48bbb4bc6622573dce0e0b3d96759cbcd3ea47bd2d93a6bdd58cbd3d9d0569bd6b09493ddaf1263b5e4cb5bdc57d053ddbd4fabd3494363b6d7aa9bb38070bbc38abbf3caf24673cfd8a0c3b147ffabc937fe9bdd3bf093bccef6cbc883906bcfd1facbc30487bbc81e5133df65483bd63c1363c14db1cbc627356bda1f3703dcda0a73c3af9733c8488423d68203dbd6379a1bc87b14f3d780d83bd8f36f7bced5681bdcfb9ebbc992638bdcdb8373da9ca94bcd06cfabceb42543bb03f0ebd563ee53cd712c9bc7aaec63dc199afbbf98290bd233c28bd9dd1753c10604ebd71263ebc4174e93bff0eee3c14db873dd03d45bcdedc463d286370bdbcf7bc3c08b1813df2ecdfbc, 'student_photos/student_425c6c2765f74d978006a2579a46276d.jpg', '2026-02-07 11:54:47');

--
-- Constraints for dumped tables
--

--
-- Constraints for table `attendance`
--
ALTER TABLE `attendance`
  ADD CONSTRAINT `attendance_ibfk_1` FOREIGN KEY (`incharge_id`) REFERENCES `incharge` (`incharge_id`),
  ADD CONSTRAINT `attendance_ibfk_2` FOREIGN KEY (`student_id`) REFERENCES `students` (`student_id`);

--
-- Constraints for table `evening_attendance`
--
ALTER TABLE `evening_attendance`
  ADD CONSTRAINT `evening_attendance_ibfk_1` FOREIGN KEY (`incharge_id`) REFERENCES `incharge` (`incharge_id`),
  ADD CONSTRAINT `evening_attendance_ibfk_2` FOREIGN KEY (`student_id`) REFERENCES `students` (`student_id`);
