import React from "react";

export default function BizHaqimizda() {
    const team = [
        {
            id: 1,
            name: "Javlon Karimov",
            role: "CEO & Founder",
            img: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
        },
        {
            id: 2,
            name: "Malika Rasulova",
            role: "Marketing Manager",
            img: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
        },
        {
            id: 3,
            name: "Sardor Usmonov",
            role: "Frontend Developer",
            img: "https://oqila.uz/wp-content/uploads/2021/04/Untitled-design7.jpg"
        },
        {
            id: 4,
            name: "Nigora Qodirova",
            role: "UI/UX Designer",
            img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
        }
    ];

    return (
        <div className="p-5">
            <h2 className="text-center mb-3">Biz haqimizda</h2>
            <p className="text-center text-muted mb-5">
                Express24 – mijozlarga sifatli va tezkor xizmat ko‘rsatish uchun yaratilgan.
                Bizning jamoamiz – professional, kreativ va halol insonlardan iborat.
            </p>

            <div className="row">
                {team.map((member) => (
                    <div key={member.id} className="col-md-3 col-sm-6 mb-4">
                        <div className="card shadow border-0">
                            <img
                                src={member.img}
                                alt={member.name}
                                className="card-img-top"
                                style={{ height: "250px", objectFit: "cover" }}
                            />
                            <div className="card-body text-center">
                                <h5 className="card-title mb-1">{member.name}</h5>
                                <p className="text-muted small">{member.role}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
